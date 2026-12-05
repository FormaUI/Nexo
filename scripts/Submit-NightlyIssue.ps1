<#
.SYNOPSIS
Files each job the nightly run failed as an issue, or adds the night to the issue already open for it.

.DESCRIPTION
Reads the run's jobs and their results, as the workflow's needs context gives them. A failed job has one issue, titled for it, while it fails: a failure with no open issue opens one, and a failure that comes back adds a comment to the issue open for it. Each says which commit of dev failed, and in which run. The repository is the one GH_REPO names, read and written through gh.

.PARAMETER Results
The run's jobs and their results, as JSON, as toJSON(needs) gives them.

.PARAMETER Commit
The commit of dev the run checked; empty where the run failed before it read one.

.PARAMETER Run
The run's address.

.EXAMPLE
./scripts/Submit-NightlyIssue.ps1 -Results '{"tests":{"result":"failure"}}' -Commit 0123abc -Run https://github.com/FormaUI/Nexo/actions/runs/1 -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)] [string] $Results,
    [Parameter(Mandatory)] [AllowEmptyString()] [string] $Commit,
    [Parameter(Mandatory)] [string] $Run
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$jobs = $Results | ConvertFrom-Json -AsHashtable
$failed = @($jobs.Keys | Where-Object { $jobs[$_].result -ceq 'failure' } | Sort-Object)

$listed = gh issue list --state open --limit 500 --json number,title
if ($LASTEXITCODE -ne 0) {
    throw 'Reading the open issues failed.'
}

$open = @(($listed -join "`n") | ConvertFrom-Json)
$checked = if ($Commit) { "dev's commit $Commit" } else { 'dev, before it read the commit' }

foreach ($job in $failed) {
    $title = "The nightly run fails in $job"
    $body = "The nightly run failed in $job on $checked, in $Run."
    $issue = $open | Where-Object { $_.title -ceq $title } | Select-Object -First 1

    if ($issue) {
        if ($PSCmdlet.ShouldProcess("issue #$($issue.number)", "Add the failure of $job")) {
            gh issue comment $issue.number --body $body
            if ($LASTEXITCODE -ne 0) {
                throw "Adding the failure of $job to issue #$($issue.number) failed."
            }
        }
    }
    elseif ($PSCmdlet.ShouldProcess("the open issues", "Open an issue for the failure of $job")) {
        gh issue create --title $title --body $body
        if ($LASTEXITCODE -ne 0) {
            throw "Opening an issue for the failure of $job failed."
        }
    }
}

Write-Host "The nightly run's failures: $(if ($failed.Count -gt 0) { $failed -join ', ' } else { 'none' })."
