# Azure DevOps Test Case Creator
param(
    [Parameter(Mandatory=$true)][string]$Organization,
    [Parameter(Mandatory=$true)][string]$Project,
    [Parameter(Mandatory=$true)][string]$PAT,
    [Parameter(Mandatory=$false)][string]$ProjectId,
    [Parameter(Mandatory=$false)][int]$UserStoryId=3,
    [Parameter(Mandatory=$false)][string]$TestPlanName="Login Feature Testing"
)

# Get project ID if not provided
if (-not $ProjectId) {
    $base64Auth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(":$PAT"))
    $headers = @{ 
        "Authorization" = "Basic $base64Auth"
        "Content-Type" = "application/json" 
    }
    $url = "https://dev.azure.com/$Organization/_apis/projects?api-version=7.1"
    $response = Invoke-WebRequest -Uri $url -Headers $headers -UseBasicParsing
    $content = $response.Content | ConvertFrom-Json
    $projectInfo = $content.value | Where-Object { $_.name -eq $Project }
    if ($projectInfo) {
        $ProjectId = $projectInfo.id
        Write-Host "Found project ID: $ProjectId" -ForegroundColor Green
    } else {
        Write-Host "ERROR: Project '$Project' not found" -ForegroundColor Red
        exit 1
    }
}

$baseUrl = "https://dev.azure.com/$Organization/$ProjectId/_apis"
$apiVersion = "7.1"
$base64Auth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(":$PAT"))
$headers = @{ "Authorization" = "Basic $base64Auth"; "Content-Type" = "application/json-patch+json" }

Write-Host "Creating test cases in Azure DevOps..." -ForegroundColor Cyan

$testCases = @(
    "TC-001: Successful Login with Valid Credentials",
    "TC-002: Login Fails with Incorrect Password",
    "TC-003: Account Lockout After 3 Failed Attempts",
    "TC-004: Empty Username Field Validation",
    "TC-005: Empty Password Field Validation",
    "TC-006: SQL Injection Prevention",
    "TC-007: XSS Prevention in Login Form",
    "TC-008: Session Management and Logout",
    "TC-009: Mobile Responsive Design",
    "TC-010: Cross-Browser Compatibility"
)

$created = 0
$failed = 0

foreach ($testCaseTitle in $testCases) {
    try {
        $body = @(
            @{ op="add"; path="/fields/System.Title"; value=$testCaseTitle }
        ) | ConvertTo-Json -Depth 10

        $url = "https://dev.azure.com/$Organization/$ProjectId/_apis/wit/workitems/`$Test%20Case?api-version=$apiVersion"
        $response = Invoke-RestMethod -Uri $url -Method POST -Headers $headers -Body $body -ErrorAction Stop
        
        Write-Host "  OK $testCaseTitle - Created (ID: $($response.id))" -ForegroundColor Green
        $created++
        Start-Sleep -Milliseconds 300
    }
    catch {
        Write-Host "  XX $testCaseTitle - Error: $($_.Exception.Message)" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "Summary: $created Created, $failed Failed" -ForegroundColor Yellow
Write-Host "View test cases: https://dev.azure.com/$Organization/$Project/_testPlans" -ForegroundColor Cyan
