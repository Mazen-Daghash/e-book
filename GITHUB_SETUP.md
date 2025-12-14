# GitHub Setup Guide

Follow these steps to push your e-book platform to GitHub.

## Prerequisites

- Git installed on your computer
- GitHub account created
- Your project ready to upload

## Step 1: Initialize Git Repository (if not already done)

```bash
# Navigate to your project directory
cd e-book

# Initialize git repository
git init
```

## Step 2: Check What Will Be Committed

```bash
# Check status to see what files will be committed
git status
```

Make sure that:
- `.env` files are NOT listed (they should be ignored)
- `node_modules/` folders are NOT listed
- `server/uploads/` contents are NOT listed (except .gitkeep)
- `client/build/` is NOT listed

## Step 3: Add Files to Git

```bash
# Add all files (respecting .gitignore)
git add .

# Verify what will be committed
git status
```

## Step 4: Make Your First Commit

```bash
# Commit with a descriptive message
git commit -m "Initial commit: E-book platform with MERN stack"
```

## Step 5: Create Repository on GitHub

1. Go to [GitHub.com](https://github.com) and log in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `ebook-platform` (or your preferred name)
   - **Description**: "E-book platform built with MERN stack"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 6: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ebook-platform.git

# Verify remote was added
git remote -v
```

## Step 7: Push to GitHub

```bash
# Push to GitHub (replace 'main' with 'master' if that's your default branch)
git branch -M main
git push -u origin main
```

If prompted, enter your GitHub username and password (or use a Personal Access Token).

## Step 8: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. Check that sensitive files are NOT visible (no .env files)

## Important: Security Checklist

Before pushing, verify:

- [ ] `.env` file is NOT in the repository (check with `git ls-files | grep .env`)
- [ ] No passwords, API keys, or secrets are in code files
- [ ] MongoDB connection strings are not hardcoded
- [ ] JWT secrets are not in the repository
- [ ] `node_modules/` is not committed

## Optional: Create a License File

If you want to add a license:

```bash
# Create a LICENSE file (choose appropriate license)
# For example, MIT License:
```

You can copy a license from [choosealicense.com](https://choosealicense.com/)

## Future Updates

To push future changes:

```bash
# Check status
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

## Using GitHub CLI (Alternative Method)

If you have GitHub CLI installed:

```bash
# Authenticate
gh auth login

# Create and push repository
gh repo create ebook-platform --public --source=. --remote=origin --push
```

## Troubleshooting

### Error: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add correct remote
git remote add origin https://github.com/YOUR_USERNAME/ebook-platform.git
```

### Error: "failed to push some refs"
```bash
# Pull changes first (if repository has README or other files)
git pull origin main --allow-unrelated-histories

# Then push
git push -u origin main
```

### Authentication Issues
If you get authentication errors:
1. Use a Personal Access Token instead of password
2. Generate one at: GitHub Settings → Developer settings → Personal access tokens
3. Use the token as your password when pushing

## What Gets Committed

✅ **Will be committed:**
- Source code files
- Configuration files (package.json, etc.)
- README and documentation
- `.gitignore` file
- `env.template` (template file, not actual .env)

❌ **Will NOT be committed (thanks to .gitignore):**
- `.env` files with sensitive data
- `node_modules/` folders
- `server/uploads/` (uploaded files)
- `client/build/` (production build)
- IDE settings
- Log files

## Next Steps After Pushing

1. Add a description to your GitHub repository
2. Consider adding topics/tags (mern, react, nodejs, mongodb, ebook)
3. Update README with repository-specific information
4. Consider adding GitHub Actions for CI/CD (optional)

