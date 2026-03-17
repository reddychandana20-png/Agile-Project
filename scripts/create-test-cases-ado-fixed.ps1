# Azure DevOps Test Case Auto-Creation Script
# Script to automatically create test cases in Azure DevOps
# Usage: powershell -File create-test-cases-ado-fixed.ps1

param(
    [Parameter(Mandatory = $true)]
    [string]$Organization,
    
    [Parameter(Mandatory = $true)]
    [string]$Project,
    
    [Parameter(Mandatory = $true)]
    [string]$PAT,  # Personal Access Token
    
    [Parameter(Mandatory = $false)]
    [int]$UserStoryId = 3,  # Default to US-003
    
    [Parameter(Mandatory = $false)]
    [string]$TestPlanName = "Login Feature Testing - Sprint 5"
)

# ==================== CONFIGURATION ====================

$baseUrl = "https://dev.azure.com/$Organization/$Project"
$apiVersion = "7.1-preview.1"

# Base64 encode PAT for Basic Auth
$base64AuthInfo = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(":$PAT"))
$headers = @{
    "Authorization" = "Basic $base64AuthInfo"
    "Content-Type"  = "application/json"
}

Write-Host "🔧 Azure DevOps Test Case Auto-Creator" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Organization: $Organization" -ForegroundColor Yellow
Write-Host "Project: $Project" -ForegroundColor Yellow
Write-Host "User Story ID: US-$UserStoryId" -ForegroundColor Yellow
Write-Host ""

# ==================== TEST CASE DATA ====================

$testCases = @(
    @{
        id         = "001"
        title      = "Verify Successful Login with Valid Credentials"
        area       = "Authentication"
        priority   = 1
        severity   = "Critical"
        tags       = @("smoke", "positive", "critical")
        steps      = @(
            @{
                action   = "Open login page"
                expected = "Login form displays"
            },
            @{
                action   = "Enter username: Nityesh26"
                expected = "Username accepted"
            },
            @{
                action   = "Enter password"
                expected = "Password accepted"
            },
            @{
                action   = "Click Sign In button"
                expected = "Form submitted"
            },
            @{
                action   = "Wait for page load"
                expected = "Dashboard displays with Welcome message"
            },
            @{
                action   = "Check session cookie"
                expected = "Session cookie created in browser"
            },
            @{
                action   = "Check authorization header"
                expected = "Auth token present in request headers"
            }
        )
    },
    @{
        id         = "002"
        title      = "Verify Login Fails with Incorrect Password"
        area       = "Authentication"
        priority   = 1
        severity   = "Critical"
        tags       = @("negative", "critical")
        steps      = @(
            @{
                action   = "Open login page"
                expected = "Login form displays"
            },
            @{
                action   = "Enter username: Nityesh26"
                expected = "Username accepted"
            },
            @{
                action   = "Enter wrong password"
                expected = "Password accepted"
            },
            @{
                action   = "Click Sign In button"
                expected = "Error message displays"
            },
            @{
                action   = "Verify error message is generic"
                expected = "Message says 'Invalid username or password'"
            }
        )
    },
    @{
        id         = "003"
        title      = "Verify Account Lockout After 3 Failed Attempts"
        area       = "Authentication"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Attempt login with wrong password"
                expected = "Error message displays"
            },
            @{
                action   = "Attempt login 2nd time with wrong password"
                expected = "Error message displays (attempt 2)"
            },
            @{
                action   = "Attempt login 3rd time with wrong password"
                expected = "Account locked message appears"
            },
            @{
                action   = "Attempt login with correct password"
                expected = "Still shows locked account message"
            }
        )
    },
    @{
        id         = "004"
        title      = "Verify Empty Username Validation"
        area       = "Validation"
        priority   = 2
        severity   = "High"
        tags       = @("validation", "negative")
        steps      = @(
            @{
                action   = "Leave username field empty"
                expected = "Username field is blank"
            },
            @{
                action   = "Enter password"
                expected = "Password accepted"
            },
            @{
                action   = "Click Sign In button"
                expected = "Validation error displays"
            },
            @{
                action   = "Verify error message"
                expected = "Error says 'Username is required'"
            }
        )
    },
    @{
        id         = "005"
        title      = "Verify Empty Password Validation"
        area       = "Validation"
        priority   = 2
        severity   = "High"
        tags       = @("validation", "negative")
        steps      = @(
            @{
                action   = "Enter username: Nityesh26"
                expected = "Username accepted"
            },
            @{
                action   = "Leave password field empty"
                expected = "Password field is blank"
            },
            @{
                action   = "Click Sign In button"
                expected = "Validation error displays"
            },
            @{
                action   = "Verify error message"
                expected = "Error says 'Password is required'"
            }
        )
    },
    @{
        id         = "006"
        title      = "Verify SQL Injection Prevention"
        area       = "Security"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Enter username: admin' OR '1'='1' --"
                expected = "Payload accepted as text"
            },
            @{
                action   = "Enter password"
                expected = "Password accepted"
            },
            @{
                action   = "Click Sign In button"
                expected = "Login fails, error message displays"
            },
            @{
                action   = "Verify no SQL errors appear"
                expected = "Application continues normally"
            }
        )
    },
    @{
        id         = "007"
        title      = "Verify XSS Prevention in Login Form"
        area       = "Security"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Enter XSS payload in username field"
                expected = "Payload accepted as text"
            },
            @{
                action   = "Enter password"
                expected = "Password accepted"
            },
            @{
                action   = "Click Sign In button"
                expected = "Login fails, no JavaScript executed"
            },
            @{
                action   = "Verify no alert or error popups"
                expected = "Page loads normally without script execution"
            }
        )
    },
    @{
        id         = "008"
        title      = "Verify Session Management and Logout"
        area       = "Security"
        priority   = 1
        severity   = "High"
        tags       = @("security", "session")
        steps      = @(
            @{
                action   = "Login with valid credentials"
                expected = "Login succeeds, dashboard displays"
            },
            @{
                action   = "Navigate to dashboard"
                expected = "Dashboard loads successfully"
            },
            @{
                action   = "Click Logout button"
                expected = "Logout executes"
            },
            @{
                action   = "Verify redirect to login"
                expected = "User redirected to login page"
            }
        )
    },
    @{
        id         = "009"
        title      = "Verify Mobile Responsive Design"
        area       = "UX"
        priority   = 2
        severity   = "Medium"
        tags       = @("mobile", "responsive")
        steps      = @(
            @{
                action   = "Open login page on iPhone 12 (375px)"
                expected = "Login form fully visible"
            },
            @{
                action   = "Test form fields on mobile"
                expected = "All fields tappable and readable"
            },
            @{
                action   = "Test on Samsung Galaxy (360px)"
                expected = "Form displays correctly"
            },
            @{
                action   = "Test login flow on mobile"
                expected = "Login works on all mobile devices"
            }
        )
    },
    @{
        id         = "010"
        title      = "Verify Cross-Browser Compatibility"
        area       = "Compatibility"
        priority   = 1
        severity   = "High"
        tags       = @("cross-browser", "regression")
        steps      = @(
            @{
                action   = "Test login on Chrome"
                expected = "Login successful, no console errors"
            },
            @{
                action   = "Test login on Firefox"
                expected = "Login successful, no console errors"
            },
            @{
                action   = "Test login on Safari (Mac)"
                expected = "Login successful, no console errors"
            },
            @{
                action   = "Test login on Edge"
                expected = "Login successful, no console errors"
            }
        )
    }
)

# ==================== HELPER FUNCTIONS ====================

function Create-TestCase {
    param(
        [hashtable]$TestCase
    )
    
    try {
        # Build work item request
        $body = @{
            fields = @{
                "System.Title"         = "$($TestCase.title)"
                "System.Description"   = "User Story: US-$UserStoryId`n`nTest Case: TC-$($TestCase.id)"
                "System.AreaPath"      = "$Project\$($TestCase.area)"
                "Microsoft.VSTS.Common.Priority" = $TestCase.priority
                "Microsoft.VSTS.TCM.Steps" = $(
                    $TestCase.steps | ForEach-Object {
                        "Step:`n  Action: $($_.action)`n  Expected: $($_.expected)`n`n"
                    }
                ) -join ""
            }
            relations = @(
                @{
                    rel        = "System.LinkTypes.Dependency-forward"
                    url        = "https://dev.azure.com/$Organization/_apis/wit/workitems/$UserStoryId"
                }
            )
        } | ConvertTo-Json -Depth 5
        
        $url = "$baseUrl/_apis/wit/workitems/`$Test%20Case?api-version=$apiVersion"
        $response = Invoke-RestMethod -Uri $url -Method POST -Headers $headers -Body $body
        
        Start-Sleep -Milliseconds 500  # Rate limiting
        
        return @{
            id     = $TestCase.id
            title  = $TestCase.title
            ado_id = $response.id
            status = "created"
        }
    }
    catch {
        Write-Host "❌ Error creating test case TC-$($TestCase.id): $_" -ForegroundColor Red
        return @{
            id     = $TestCase.id
            title  = $TestCase.title
            status = "failed"
            error  = $_.Exception.Message
        }
    }
}

# ==================== MAIN EXECUTION ====================

$createdTestCases = @()
$failedTestCases = @()

Write-Host "Creating test cases..." -ForegroundColor Cyan
Write-Host ""

foreach ($testCase in $testCases) {
    $result = Create-TestCase $testCase
    
    if ($result.status -eq "created") {
        $createdTestCases += $result
        Write-Host "✅ TC-$($testCase.id): $($testCase.title)" -ForegroundColor Green
        Write-Host "   Azure DevOps ID: $($result.ado_id)" -ForegroundColor DarkGreen
    }
    else {
        $failedTestCases += $result
        Write-Host "❌ TC-$($testCase.id): $($testCase.title)" -ForegroundColor Red
        Write-Host "   Error: $($result.error)" -ForegroundColor DarkRed
    }
}

# ==================== SUMMARY ====================

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Test Case Creation Summary" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Total Test Cases Created: $($createdTestCases.Count) / $($testCases.Count)" -ForegroundColor Yellow
Write-Host ""

if ($createdTestCases.Count -gt 0) {
    Write-Host "✅ Successfully Created Tests:" -ForegroundColor Green
    $createdTestCases | ForEach-Object {
        Write-Host "   • TC-$($_.id) (Azure DevOps ID: $($_.ado_id))" -ForegroundColor Green
    }
}

if ($failedTestCases.Count -gt 0) {
    Write-Host ""
    Write-Host "❌ Failed to Create Tests:" -ForegroundColor Red
    $failedTestCases | ForEach-Object {
        Write-Host "   • TC-$($_.id): $($_.error)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "📊 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Visit: https://dev.azure.com/$Organization/$Project/_testPlans" -ForegroundColor Yellow
Write-Host "2. Create new test plan: $TestPlanName" -ForegroundColor Yellow
Write-Host "3. Add created test cases to the test plan" -ForegroundColor Yellow
Write-Host "4. Assign test cases to testers" -ForegroundColor Yellow
Write-Host "5. Begin manual testing using documentation in QA_DOCUMENTATION folder" -ForegroundColor Yellow
Write-Host ""

# Return exit code based on success
if ($failedTestCases.Count -gt 0) {
    exit 1
}
else {
    exit 0
}
