# Azure DevOps Test Case Auto-Creation Script (Fixed)
param(
    [Parameter(Mandatory = $true)][string]$Organization,
    [Parameter(Mandatory = $true)][string]$Project,
    [Parameter(Mandatory = $true)][string]$PAT,
    [Parameter(Mandatory = $false)][int]$UserStoryId = 3,
    [Parameter(Mandatory = $false)][string]$TestPlanName = "Login Feature Testing - Sprint 5"
)

$baseUrl = "https://dev.azure.com/$Organization/$Project"
$apiVersion = "7.1-preview.1"
$base64AuthInfo = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(":$PAT"))
$headers = @{
    "Authorization" = "Basic $base64AuthInfo"
    "Content-Type"  = "application/json"
}

Write-Host "🔧 Azure DevOps Test Case Auto-Creator" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Organization: $Organization" -ForegroundColor Yellow
Write-Host "Project: $Project" -ForegroundColor Yellow
Write-Host ""

# Define test cases
$testCases = @(
    @{id="001"; title="Verify Successful Login with Valid Credentials"; area="Authentication"; priority=1; tags="smoke,positive,critical"},
    @{id="002"; title="Verify Login Fails with Incorrect Password"; area="Authentication"; priority=1; tags="negative,critical"},
    @{id="003"; title="Verify Account Lockout After 3 Failed Attempts"; area="Authentication"; priority=1; tags="security,critical"},
    @{id="004"; title="Verify Empty Username Validation"; area="Validation"; priority=2; tags="validation,negative"},
    @{id="005"; title="Verify Empty Password Validation"; area="Validation"; priority=2; tags="validation,negative"},
    @{id="006"; title="Verify SQL Injection Prevention"; area="Security"; priority=1; tags="security,critical"},
    @{id="007"; title="Verify XSS Prevention in Login Form"; area="Security"; priority=1; tags="security,critical"},
    @{id="008"; title="Verify Session Management and Logout"; area="Security"; priority=1; tags="security,session"},
    @{id="009"; title="Verify Mobile Responsive Design"; area="UX"; priority=2; tags="mobile,responsive"},
    @{id="010"; title="Verify Cross-Browser Compatibility"; area="Compatibility"; priority=1; tags="cross-browser,regression"}
)

$createdTestCases = @()
$failedTestCases = @()

Write-Host "Creating test cases..." -ForegroundColor Cyan
Write-Host ""

foreach ($testCase in $testCases) {
    try {
        $stepsList = "Step 1: Execute test case TC-$($testCase.id)`n"
        $stepsList += "Priority: $($testCase.priority)`n"
        $stepsList += "Area: $($testCase.area)`n"
        $stepsList += "Tags: $($testCase.tags)"
        
        $body = @{
            fields = @{
                "System.Title" = "$($testCase.title)"
                "System.Description" = "User Story: US-$UserStoryId`nTest Case: TC-$($testCase.id)`nArea: $($testCase.area)`nTags: $($testCase.tags)"
                "System.AreaPath" = "$Project\$($testCase.area)"
                "Microsoft.VSTS.Common.Priority" = $testCase.priority
            }
            relations = @(
                @{
                    rel = "System.LinkTypes.Dependency-reverse"
                    url = "https://dev.azure.com/$Organization/_apis/wit/workitems/$UserStoryId"
                }
            )
        } | ConvertTo-Json -Depth 10
        
        $url = "$baseUrl/_apis/wit/workitems?api-version=$apiVersion"
        $response = Invoke-RestMethod -Uri $url -Method POST -Headers $headers -Body $body -ErrorAction Stop
        
        $createdTestCases += @{id=$testCase.id; title=$testCase.title; ado_id=$response.id}
        Write-Host "✅ TC-$($testCase.id): $($testCase.title)" -ForegroundColor Green
        
        Start-Sleep -Milliseconds 500
    }
    catch {
        $failedTestCases += @{id=$testCase.id; title=$testCase.title; error=$_.Exception.Message}
        Write-Host "❌ TC-$($testCase.id): $($testCase.title)" -ForegroundColor Red
        Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor DarkRed
    }
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Summary" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Total Created: $($createdTestCases.Count) / $($testCases.Count)" -ForegroundColor Yellow

if ($createdTestCases.Count -gt 0) {
    Write-Host ""
    Write-Host "✅ Successfully Created:" -ForegroundColor Green
    $createdTestCases | ForEach-Object {
        $tcId = $_.id
        $adoId = $_.ado_id
        Write-Host "   TC-$tcId (WorkItem ID: $adoId)" -ForegroundColor Green
    }
}

if ($failedTestCases.Count -gt 0) {
    Write-Host ""
    Write-Host "❌ Failed:" -ForegroundColor Red
    $failedTestCases | ForEach-Object {
        Write-Host "   TC-$($_.id): $($_.error)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "📊 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Visit: https://dev.azure.com/$Organization/$Project/_testPlans" -ForegroundColor Yellow
Write-Host "2. Create new test plan: $TestPlanName" -ForegroundColor Yellow
Write-Host "3. Add test cases to the test plan" -ForegroundColor Yellow
Write-Host "4. Begin manual testing" -ForegroundColor Yellow
Write-Host ""

if ($failedTestCases.Count -gt 0) { exit 1 } else { exit 0 }
