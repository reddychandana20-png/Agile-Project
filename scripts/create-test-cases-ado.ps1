# Azure DevOps Test Case Auto-Creation Script
# Script to automatically create test cases in Azure DevOps
# Usage: powershell -File create-test-cases-ado.ps1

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
        id         = 001
        title      = "Verify Successful Login with Valid Credentials"
        area       = "Authentication"
        priority   = 1
        severity   = "Critical"
        tags       = @("smoke", "positive", "critical")
        steps      = @(
            @{
                action   = "Navigate to https://[learning-portal-url]/login"
                expected = "Login page loads successfully within 3 seconds"
            },
            @{
                action   = "Verify login page elements are visible"
                expected = "Username field, password field, Sign In button visible"
            },
            @{
                action   = "Enter username: Nityesh26"
                expected = "Username appears in field"
            },
            @{
                action   = "Enter password: Rubyreddy@20"
                expected = "Password masked with asterisks"
            },
            @{
                action   = "Click Sign In button"
                expected = "System processes request, loading indicator appears"
            },
            @{
                action   = "Verify successful login"
                expected = "Dashboard loads, student name displayed"
            },
            @{
                action   = "Verify session cookie exists"
                expected = "Session cookie has HttpOnly and Secure flags"
            }
        )
    },
    @{
        id         = 002
        title      = "Verify Login Failure with Incorrect Password"
        area       = "Authentication"
        priority   = 1
        severity   = "Critical"
        tags       = @("negative", "critical")
        steps      = @(
            @{
                action   = "Enter username: Nityesh26"
                expected = "Username entered"
            },
            @{
                action   = "Enter password: WrongPassword@123"
                expected = "Password masked"
            },
            @{
                action   = "Click Sign In button"
                expected = "Login fails with error message"
            },
            @{
                action   = "Verify error message"
                expected = "Generic error: 'Your username or password is incorrect'"
            },
            @{
                action   = "Verify user remains on login page"
                expected = "Dashboard not loaded"
            }
        )
    },
    @{
        id         = 003
        title      = "Verify Account Lockout After 3 Failed Attempts"
        area       = "Security"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Attempt login with wrong password 3 times"
                expected = "Each attempt fails with generic error"
            },
            @{
                action   = "Attempt 4th login with correct password"
                expected = "Account locked error message displayed"
            },
            @{
                action   = "Verify account is locked"
                expected = "Error: 'Account locked. Try again in 30 minutes'"
            },
            @{
                action   = "Wait 30 minutes and retry"
                expected = "Account unlocks - can login with correct password"
            }
        )
    },
    @{
        id         = 004
        title      = "Verify Empty Username Field Validation"
        area       = "Data Validation"
        priority   = 1
        severity   = "Critical"
        tags       = @("validation", "critical")
        steps      = @(
            @{
                action   = "Leave username field empty"
                expected = "Field is empty"
            },
            @{
                action   = "Enter valid password"
                expected = "Password entered"
            },
            @{
                action   = "Click Sign In button"
                expected = "Validation error appears"
            },
            @{
                action   = "Verify validation error message"
                expected = "Error: 'Username is required'"
            }
        )
    },
    @{
        id         = 005
        title      = "Verify Empty Password Field Validation"
        area       = "Data Validation"
        priority   = 1
        severity   = "Critical"
        tags       = @("validation", "critical")
        steps      = @(
            @{
                action   = "Enter valid username"
                expected = "Username entered"
            },
            @{
                action   = "Leave password field empty"
                expected = "Field is empty"
            },
            @{
                action   = "Click Sign In button"
                expected = "Validation error appears"
            },
            @{
                action   = "Verify validation error message"
                expected = "Error: 'Password is required'"
            }
        )
    },
    @{
        id         = 006
        title      = "Verify SQL Injection Prevention"
        area       = "Security"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Enter username: ' OR '1'='1"
                expected = "Malicious string entered"
            },
            @{
                action   = "Enter password: ' OR '1'='1"
                expected = "Malicious string entered"
            },
            @{
                action   = "Click Sign In button"
                expected = "Login fails with generic error"
            },
            @{
                action   = "Verify no SQL error exposed"
                expected = "No database error message visible"
            }
        )
    },
    @{
        id         = 007
        title      = "Verify XSS Prevention"
        area       = "Security"
        priority   = 1
        severity   = "Critical"
        tags       = @("security", "critical")
        steps      = @(
            @{
                action   = "Enter username: <script>alert('XSS')</script>"
                expected = "Script payload entered"
            },
            @{
                action   = "Enter valid password"
                expected = "Password entered"
            },
            @{
                action   = "Click Sign In button"
                expected = "Login fails, no alert popup"
            },
            @{
                action   = "Verify script was not executed"
                expected = "No JavaScript alert displayed"
            }
        )
    },
    @{
        id         = 008
        title      = "Verify Session Timeout"
        area       = "Security"
        priority   = 2
        severity   = "High"
        tags       = @("security", "session")
        steps      = @(
            @{
                action   = "Login with valid credentials"
                expected = "Successfully logged in"
            },
            @{
                action   = "Wait 30 minutes without interaction"
                expected = "Session silently expires"
            },
            @{
                action   = "Attempt to access dashboard"
                expected = "Redirected to login page"
            },
            @{
                action   = "Verify timeout message"
                expected = "Message: 'Your session has expired'"
            }
        )
    },
    @{
        id         = 009
        title      = "Verify Mobile Responsive Design"
        area       = "UI/UX"
        priority   = 2
        severity   = "High"
        tags       = @("responsive", "mobile")
        steps      = @(
            @{
                action   = "Open login page on iPhone 12 (390x844)"
                expected = "Page loads with mobile layout"
            },
            @{
                action   = "Verify all elements fit within screen"
                expected = "No horizontal scrolling needed"
            },
            @{
                action   = "Enter username and password"
                expected = "Input fields easily usable on mobile"
            },
            @{
                action   = "Verify Sign In button is tappable (48x48px min)"
                expected = "Button has adequate size for touch"
            }
        )
    },
    @{
        id         = 010
        title      = "Verify Cross-Browser Compatibility"
        area       = "Compatibility"
        priority   = 2
        severity   = "High"
        tags       = @("cross-browser", "compatibility")
        steps      = @(
            @{
                action   = "Test on Chrome latest"
                expected = "Login works correctly"
            },
            @{
                action   = "Test on Firefox latest"
                expected = "Login works correctly"
            },
            @{
                action   = "Test on Safari latest"
                expected = "Login works correctly"
            },
            @{
                action   = "Test on Edge latest"
                expected = "Login works correctly"
            }
        )
    }
)

# ==================== FUNCTION: Create Test Case ====================

function Create-TestCase {
    param(
        [hashtable]$TestCase
    )
    
    $testCaseId = "TC-{0:D3}" -f $TestCase.id
    $url = "$baseUrl/_apis/wit/workitems/`$Test%20Case?api-version=$apiVersion"
    
    # Build steps array
    $stepsArray = @()
    foreach ($step in $TestCase.steps) {
        $stepsArray += @{
            "@type" = "Microsoft.VisualStudio.Services.WebApi.Patch.Operation"
            "op"    = "add"
            "from"  = $null
            "path"  = "/fields/Microsoft.VSTS.TCM.Steps/-1"
            "value" = @{
                "step"     = $step.action
                "expected" = $step.expected
            }
        }
    }
    
    $body = @(
        @{
            "op"    = "add"
            "path"  = "/fields/System.Title"
            "value" = "$testCaseId - $($TestCase.title)"
        },
        @{
            "op"    = "add"
            "path"  = "/fields/System.Description"
            "value" = "Test Case: $testCaseId`nUser Story: US-$UserStoryId`nPriority: $($TestCase.priority)`nSeverity: $($TestCase.severity)"
        },
        @{
            "op"    = "add"
            "path"  = "/fields/System.AreaPath"
            "value" = "$Project/Authentication/$($TestCase.area)"
        },
        @{
            "op"    = "add"
            "path"  = "/fields/Microsoft.VSTS.Common.Priority"
            "value" = $TestCase.priority
        },
        @{
            "op"    = "add"
            "path"  = "/fields/Microsoft.VSTS.Common.Severity"
            "value" = $TestCase.severity
        }
    ) + $stepsArray
    
    try {
        $response = Invoke-RestMethod -Uri $url -Method Post -Headers $headers -Body ($body | ConvertTo-Json -Depth 10)
        Write-Host "✅ Created: $testCaseId - $($TestCase.title)" -ForegroundColor Green
        return $response.id
    }
    catch {
        Write-Host "❌ Failed: $testCaseId - $($_.Exception.Message)" -ForegroundColor Red
        return $null
    }
}

# ==================== MAIN EXECUTION ====================

Write-Host "📋 Creating Test Cases..." -ForegroundColor Cyan
Write-Host ""

$createdTestCases = @()

foreach ($testCase in $testCases) {
    $result = Create-TestCase -TestCase $testCase
    if ($null -ne $result) {
        $createdTestCases += @{
            id   = $testCase.id
            name = $testCase.title
            ado_id = $result
        }
    }
    Start-Sleep -Milliseconds 500  # Rate limiting
}

# ==================== RESULTS ====================

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "📊 SUMMARY" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "Total Test Cases Created: $($createdTestCases.Count) / $($testCases.Count)" -ForegroundColor Yellow
Write-Host ""

if ($createdTestCases.Count -gt 0) {
    Write-Host "✅ Successfully Created Tests:" -ForegroundColor Green
    $createdTestCases | ForEach-Object {
        Write-Host "   • TC-$($_.id -string) (Azure DevOps ID: $($_.ado_id))" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "📍 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Review test cases in Azure DevOps: $baseUrl/_testPlans" -ForegroundColor Yellow
Write-Host "2. Link test cases to User Story US-$UserStoryId"
Write-Host "3. Create Test Plan and add test cases to suite"
Write-Host "4. Execute manual tests first"
Write-Host "5. Run automation tests"
Write-Host ""
Write-Host "✨ Script completed!" -ForegroundColor Green
