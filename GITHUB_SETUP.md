# 🚀 Publishing to GitHub - Step by Step Guide

Your project is now ready to be published to GitHub! Follow these steps:

## ✅ Already Completed
- ✅ Git repository initialized
- ✅ All files added and committed
- ✅ `.gitignore` file created

## 📝 Next Steps

### Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and log in
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `education-app` (or any name you prefer)
   - **Description**: `Modern UTBK Tryout Platform - Educational learning app with Indonesian localization`
   - **Visibility**: Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
# Add the remote repository (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main (if you prefer main over master)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/athal/education-app.git
git branch -M main
git push -u origin main
```

### Step 3: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. The README.md will be displayed on the repository homepage

## 🔄 Future Updates

When you make changes to your code, use these commands to update GitHub:

```bash
# Check what files changed
git status

# Add all changed files
git add .

# Commit with a descriptive message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## 📌 Quick Reference Commands

```bash
# Check current status
git status

# Add specific file
git add filename.js

# Add all files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes (if working with others)
git pull

# View commit history
git log --oneline
```

## 🌐 Optional: Enable GitHub Pages (for live demo)

If you want to host your app online for free:

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **"main"** branch and **"/root"** folder
4. Click **Save**
5. Run these commands to deploy:

```bash
npm run build
git add build/
git commit -m "Add build folder for GitHub Pages"
git push
```

Then update your repository settings to serve from the `build` folder.

**Better option: Use Vercel or Netlify for automatic deployments**
- [Vercel](https://vercel.com) - Connect your GitHub repo for automatic deployments
- [Netlify](https://netlify.com) - Drag and drop your `build` folder

## 🆘 Troubleshooting

### Authentication Issues
If you get authentication errors, you may need to:
1. Set up a Personal Access Token (PAT) on GitHub
2. Use SSH keys instead of HTTPS

### Large Files
If you have large files (>100MB), you'll need Git LFS:
```bash
git lfs install
git lfs track "*.large-file-extension"
```

## 📧 Need Help?

- [GitHub Documentation](https://docs.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Your project is ready! Just follow Step 1 and Step 2 above to publish to GitHub.** 🎉

