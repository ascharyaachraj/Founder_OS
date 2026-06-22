# GitHub Setup Guide for FounderOS

## Prerequisites

You need to set up authentication with GitHub before pushing code. Follow one of the methods below:

## Method 1: GitHub Personal Access Token (Recommended)

### Step 1: Generate a Personal Access Token

1. Go to GitHub Settings: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Set the following permissions:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows)
4. Set expiration (90 days or custom)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)

### Step 2: Store Credentials

#### On Windows (Recommended):
1. Open Command Prompt or PowerShell
2. Run: `git config --global credential.helper wincred`
3. Try pushing (git will prompt for username/password)
4. Use your GitHub username and paste the token as password

#### Or use Git Credential Manager:
```bash
git config --global credential.helper manager-core
```

### Step 3: Push Your Repository

```bash
cd c:\Users\Acer\Desktop\FounderOS

# Before pushing, make sure the GitHub repository exists!
# Go to https://github.com/new and create a repository named "FounderOS"

# Then push:
git push -u origin main
```

## Method 2: SSH Keys (Alternative)

### Step 1: Generate SSH Key
```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```
Press Enter for all prompts to use default settings.

### Step 2: Add SSH Key to GitHub
1. Copy your public key:
```bash
type $env:USERPROFILE\.ssh\id_ed25519.pub
```
2. Go to GitHub Settings: https://github.com/settings/keys
3. Click "New SSH key"
4. Paste your public key
5. Save

### Step 3: Update Remote and Push
```bash
cd c:\Users\Acer\Desktop\FounderOS
git remote remove origin
git remote add origin git@github.com:ascharyaachraj/FounderOS.git
git push -u origin main
```

## Troubleshooting

### "Repository not found"
- Make sure you created a repository on GitHub first
- Check that the URL is correct
- Verify your credentials are valid

### "Permission denied"
- Check your GitHub token permissions
- Ensure token hasn't expired
- Try re-authenticating: `git config --global credential.reject origin https://github.com`

### Still having issues?
1. Clear stored credentials: `git config --global --unset credential.helper`
2. Try again with fresh authentication
3. Check GitHub's documentation: https://docs.github.com/en/authentication

## Important: Create Repository on GitHub First

Before pushing, you MUST create a repository on GitHub:

1. Go to https://github.com/new
2. Fill in:
   - Repository name: `FounderOS`
   - Description: `FounderOS - AI Powered Startup Operating System`
   - Visibility: Public or Private (your choice)
   - Do NOT initialize with README (we already have one)
3. Click "Create repository"
4. Then follow the "or push an existing repository from the command line" instructions

## Next Steps After Push

Once your code is pushed to GitHub:

1. Set up branch protection rules (Settings > Branches)
2. Enable GitHub Actions for CI/CD
3. Set up deploy keys if needed
4. Invite team members to the repository
5. Configure webhook integrations

Good luck with FounderOS! 🚀
