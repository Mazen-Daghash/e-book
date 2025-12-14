# Quick GitHub Push Guide

## Quick Commands (Copy & Paste)

```bash
# 1. Navigate to project directory
cd C:\Users\mazen\Desktop\e-book

# 2. Initialize git (if not done already)
git init

# 3. Add all files
git add .

# 4. Make first commit
git commit -m "Initial commit: E-book platform with MERN stack"

# 5. Create repository on GitHub.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

## Important Before Pushing

1. **Make sure `.env` is NOT committed:**
   ```bash
   git ls-files | grep .env
   ```
   This should return nothing. If it shows `.env`, it's in the repository - remove it!

2. **Check sensitive files:**
   ```bash
   git status
   ```
   Make sure you don't see:
   - `.env`
   - Any files with passwords or API keys

## After Creating GitHub Repository

1. Go to https://github.com/new
2. Create repository (don't initialize with README)
3. Copy the repository URL
4. Use it in step 5 above

## Troubleshooting

**Authentication Error?**
- Use Personal Access Token instead of password
- Generate at: https://github.com/settings/tokens

**Remote already exists?**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

