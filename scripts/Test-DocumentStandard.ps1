<#
.SYNOPSIS
Holds Nexo's documents to Dev-Workflows' documentation standard.

.DESCRIPTION
Runs the standard's own check, Test-DocumentStandard, from the checkout of the Dev-Workflows release CLAUDE.md names: the one DEV_WORKFLOWS_SOURCE names, or the tooling's, ~/.dev-workflows/<tag>, cloned there where it's missing. It checks each document's place and name, the README's links, the roadmap, the changelog, and the decision record's entries and index.

It fails on each problem the check names, and on each document in docs/accepted or docs/rejected that no decision links. It lists each advisory finding, which fails nothing.

.EXAMPLE
./scripts/Test-DocumentStandard.ps1
#>
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$root = Split-Path $PSScriptRoot -Parent
$tag = [regex]::Match((Get-Content -LiteralPath (Join-Path $root 'CLAUDE.md') -Raw), 'https://github\.com/AlonSoft-net/Dev-Workflows/blob/(v[^/]+)/README\.md').Groups[1].Value

if (-not $tag) {
    throw 'CLAUDE.md links to no release of Dev-Workflows, whose documentation standard the documents are held to.'
}

$checkout = if ($env:DEV_WORKFLOWS_SOURCE) { [System.IO.Path]::GetFullPath($env:DEV_WORKFLOWS_SOURCE, $PWD.ProviderPath) } else { Join-Path $HOME '.dev-workflows' $tag }
$module = Join-Path $checkout 'modules' 'Dev-Workflows.psd1'

if (-not (Test-Path -LiteralPath $module)) {
    if ($env:DEV_WORKFLOWS_SOURCE) {
        throw "DEV_WORKFLOWS_SOURCE names $checkout, which holds no Dev-Workflows module."
    }

    # A clone that stopped part of the way leaves a folder git won't clone into again, which only its removal clears.
    if (Test-Path -LiteralPath $checkout) {
        throw "$checkout holds no Dev-Workflows module, as a clone that stopped part of the way leaves it: remove it, and the next run clones Dev-Workflows $tag again."
    }

    git clone --quiet --depth 1 --branch $tag https://github.com/AlonSoft-net/Dev-Workflows $checkout

    if ($LASTEXITCODE -ne 0) {
        throw "Dev-Workflows $tag couldn't be cloned into $checkout, where the tooling keeps it."
    }
}

Import-Module $module -Force

$result = Test-DocumentStandard -Root $root -Repository 'FormaUI/Nexo'
$problems = @($result.Problems) + @($result.Unrecorded | ForEach-Object { "$_ is in docs/accepted or docs/rejected, and no decision links it" })

foreach ($finding in $result.Findings) {
    Write-Host "  Advisory: $finding"
}

Write-Host "Checked $($result.Documents) documents against Dev-Workflows $tag's documentation standard."

if ($problems.Count -gt 0) {
    foreach ($problem in $problems) {
        Write-Host "  $problem"
    }

    throw "The documentation standard's check found $($problems.Count) $(if ($problems.Count -eq 1) { 'problem' } else { 'problems' })."
}
