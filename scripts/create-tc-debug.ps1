param(
    [Parameter(Mandatory=$true)][string]$Org,
    [Parameter(Mandatory=$true)][string]$Project,
    [Parameter(Mandatory=$true)][string]$PAT
)

$base64Auth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(":$PAT"))
$headers = @{ 
    "Authorization" = "Basic $base64Auth"
    "Content-Type" = "application/json-patch+json"
}

# Get project ID
$projResponse = Invoke-WebRequest -Uri "https://dev.azure.com/$Org/_apis/projects?api-version=7.1" -Headers $headers -UseBasicParsing
$projContent = $projResponse.Content | ConvertFrom-Json
$projId = ($projContent.value | Where-Object { $_.name -eq $Project }).id
Write-Host "Project ID: $projId" -ForegroundColor Green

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

foreach ($tcTitle in $testCases) {
    try {
        $body = @(
            @{ op="add"; path="/fields/System.Title"; value=$tcTitle }
        ) | ConvertTo-Json -Depth 10

        $url = "https://dev.azure.com/$Org/$projId/_apis/wit/workitems/`$Test%20Case?api-version=7.1"
        Write-Host "Creating: $tcTitle" -ForegroundColor Cyan
        Write-Host "  URL: $url" -ForegroundColor DarkGray
        Write-Host "  Body: $body" -ForegroundColor DarkGray
        
        $response = Invoke-WebRequest -Uri $url -Method POST -Headers $headers -Body $body -UseBasicParsing
        Write-Host "  SUCCESS - ID: $($response.id)" -ForegroundColor Green
        $created++
    }
    catch {
        $errMsg = $_.Exception.Message
        if ($_.Exception.Response) {
            $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            $errBody = $reader.ReadToEnd()
            $reader.Dispose()
            Write-Host "  FAIL - $errMsg" -ForegroundColor Red
            Write-Host "  Response: $errBody" -ForegroundColor DarkRed
        } else {
            Write-Host "  FAIL - $errMsg" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "Created: $created/$($testCases.Count)" -ForegroundColor Yellow
