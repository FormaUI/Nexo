<#
.SYNOPSIS
Runs the gate: the tests, the bundle, the package project's build with no warnings, and the format check; with -Full, packs both packages and verifies them as consumers receive them.

.DESCRIPTION
The gate has two parts, which run in order where -Part names neither, and which CI runs as jobs of their own, each where a change reaches it:

- Tests: the test suite, which checks the sources and every document's links and examples, then the documents against Dev-Workflows' documentation standard, by scripts/Test-DocumentStandard.ps1.
- Packages: the bundle, the package project's build with no warnings and the format check, and with -Full, both packages packed into artifacts/ and verified.

Each step's time is written once the gate ends, whether it passes or fails, and added to the job's summary in CI.

.PARAMETER Part
Runs one part of the gate alone: Tests or Packages.

.PARAMETER Clean
Removes every build output first, so the build starts from nothing.

.PARAMETER Full
Runs the full gate: the gate, then both packages packed into artifacts/ as a release ships them, each checked against the files its list names and installed into a consumer outside the repository, by scripts/Test-Packages.ps1.

.EXAMPLE
./build.ps1 -Clean

.EXAMPLE
./build.ps1 -Full

.EXAMPLE
./build.ps1 -Part Packages -Full
#>
[CmdletBinding()]
param(
    [ValidateSet('Tests', 'Packages')] [string] $Part,
    [switch] $Clean,
    [switch] $Full
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if ($Full -and $Part -eq 'Tests') {
    throw '-Full packs and verifies the packages, which -Part Tests leaves out: run ./build.ps1 -Full, or -Part Packages -Full.'
}

$root = $PSScriptRoot
$nuget = Join-Path $root 'nuget'
$solution = 'Forma.Nexo.slnx'
$tests = Join-Path $root 'tests'
$artifacts = Join-Path $root 'artifacts'
$testing = $Part -ne 'Packages'
$packaging = $Part -ne 'Tests'
$steps = [System.Collections.Generic.List[object]]::new()

# Runs one step of the gate, and records its time and whether it passed.
function Invoke-Step {
    param([Parameter(Mandatory)] [string] $Name, [Parameter(Mandatory)] [scriptblock] $Action)

    Write-Host $Name
    $watch = [System.Diagnostics.Stopwatch]::StartNew()
    $passed = $false

    try {
        & $Action
        $passed = $true
    }
    finally {
        $steps.Add([pscustomobject]@{ Name = $Name; Seconds = $watch.Elapsed.TotalSeconds; Passed = $passed })
    }
}

# Each step's time, in the output and, in CI, in the job's summary.
function Write-StepTime {
    $rows = foreach ($step in $steps) {
        [pscustomobject]@{ Name = $step.Name; Time = '{0:0.0} s' -f $step.Seconds; Result = if ($step.Passed) { 'passed' } else { 'failed' } }
    }

    # The names' column is as wide as the longest, so every time lines up.
    $width = ($rows | ForEach-Object { $_.Name.Length } | Measure-Object -Maximum).Maximum

    Write-Host "`nEach step's time"
    foreach ($row in $rows) {
        Write-Host ('  {0} {1,8}  {2}' -f $row.Name.PadRight($width), $row.Time, $row.Result)
    }

    # A summary that can't be written leaves the gate's own result, and its error, as they were.
    if ($env:GITHUB_STEP_SUMMARY) {
        $table = @('### Each step''s time', '', '| Step | Time | Result |', '| --- | --: | --- |') + @($rows | ForEach-Object { "| $($_.Name) | $($_.Time) | $($_.Result) |" }) + ''

        try {
            Add-Content -LiteralPath $env:GITHUB_STEP_SUMMARY -Value $table
        }
        catch {
            Write-Warning "The step times weren't added to the job's summary: $($_.Exception.Message)"
        }
    }
}

try {
    if ($Clean) {
        # The package project's bin and obj, its bundle, and the packed artifacts, which dotnet clean alone leaves behind.
        Invoke-Step 'Cleaning' {
            Get-ChildItem $nuget -Directory -Recurse -Include 'bin', 'obj', 'wwwroot' | Remove-Item -Recurse -Force
            if (Test-Path $artifacts) {
                Remove-Item $artifacts -Recurse -Force
            }
        }
    }

    # Both parts need the root's packages, which bundle Nexo, and the tests need their own as well.
    $packageFolders = @($root) + @(if ($testing) { $tests })
    foreach ($folder in $packageFolders) {
        if (-not (Test-Path (Join-Path $folder 'node_modules'))) {
            Invoke-Step "Restoring $(Split-Path $folder -Leaf)" {
                npm ci --prefix $folder --no-audit --no-fund
                if ($LASTEXITCODE -ne 0) {
                    throw "npm ci failed for $folder."
                }
            }
        }
    }

    if ($testing) {
        Invoke-Step 'Testing' {
            npm test --prefix $tests
            if ($LASTEXITCODE -ne 0) {
                throw 'The tests failed.'
            }
        }

        # The documents' places, names and records, held to Dev-Workflows' documentation standard in a process of its own, so the module the check imports stays out of the gate's.
        Invoke-Step 'Checking the documentation standard' {
            pwsh -NoProfile -NonInteractive -File (Join-Path $root 'scripts' 'Test-DocumentStandard.ps1')
            if ($LASTEXITCODE -ne 0) {
                throw "The documents don't meet the documentation standard."
            }
        }
    }

    if (-not $packaging) {
        return
    }

    # The bundle, the package and the sources all take their version from src/language/Versions.mjs.
    Invoke-Step 'Bundling' {
        npm run bundle --prefix $root
        if ($LASTEXITCODE -ne 0) {
            throw 'The bundle failed.'
        }
    }

    # The package project's folder, which holds the solution. dotnet finds global.json from the working directory up, so the SDK the root's global.json pins applies here.
    Push-Location $nuget
    try {
        Invoke-Step 'Building' {
            dotnet build $solution -nologo
            if ($LASTEXITCODE -ne 0) {
                throw 'dotnet build failed.'
            }
        }

        Invoke-Step 'Checking formatting' {
            dotnet format $solution --verify-no-changes
            if ($LASTEXITCODE -ne 0) {
                throw 'dotnet format found changes to make; run: dotnet format Forma.Nexo.slnx from nuget/'
            }
        }
    }
    finally {
        Pop-Location
    }

    if (-not $Full) {
        return
    }

    # The packages a release publishes: packed afresh, the NuGet package by a build that records its source as a release's does.
    if (Test-Path $artifacts) {
        Remove-Item $artifacts -Recurse -Force
    }

    Push-Location $nuget
    try {
        Invoke-Step 'Packing the NuGet package' {
            dotnet pack Forma.Nexo.csproj -c Release -nologo -o $artifacts -p:ContinuousIntegrationBuild=true
            if ($LASTEXITCODE -ne 0) {
                throw 'dotnet pack failed.'
            }
        }
    }
    finally {
        Pop-Location
    }

    Invoke-Step 'Packing the npm package' {
        npm pack $root --pack-destination $artifacts --loglevel=error
        if ($LASTEXITCODE -ne 0) {
            throw 'npm pack failed.'
        }
    }

    Invoke-Step 'Verifying the packages' {
        $version = [regex]::Match((Get-Content (Join-Path $root 'src' 'language' 'Versions.mjs') -Raw), "implementation = '([^']+)'").Groups[1].Value
        & (Join-Path $root 'scripts' 'Test-Packages.ps1') -Directory $artifacts -Version $version
    }
}
finally {
    Write-StepTime
}
