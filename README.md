# employee-training-app

Demo training app (React + Vite) with:
- Admin Mode (add in-memory modules: text, video, quiz)
- Progress bar, learning-style toggle, quizzes
- Two sample topics: **Making an omelette** and **Setting up company email**

---

## Quick local test

Prerequisites: Node.js (v16+ recommended)

```bash
# install deps
npm install

# run dev server
npm run dev

# open the browser at the URL printed by Vite (usually http://localhost:5173)
```

---

## How to push this project to GitHub (step-by-step)

### Option A — Create repo on GitHub (web) and push from your machine

1. Go to https://github.com and sign in (create an account if needed).
2. Click **New repository** and name it **employee-training-app**. (Public or Private — your choice.)
3. On your computer, unzip or move this project folder into a convenient location and open a terminal there.
4. Run these commands (replace `YOUR_USERNAME` with your GitHub username):

```bash
# initialize git and set main branch
git init
git branch -M main

# stage files and commit
git add .
git commit -m "Initial commit — training app demo"

# add the GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/employee-training-app.git

# push to GitHub (you may be prompted for credentials)
git push -u origin main
```

> **Note:** If Git asks for a password, GitHub now requires a Personal Access Token (PAT) instead of your account password. You can create one at https://github.com/settings/tokens (grant `repo` scope for private repos). Use your PAT when prompted for a password.

### Option B — Use GitHub CLI (if installed)

If you have the `gh` command installed and authenticated (`gh auth login`), run:

```bash
gh repo create employee-training-app --public --source=. --remote=origin --push
```

This creates the remote repo and pushes in one step.

---

## Import to CodeSandbox

After the repo is on GitHub, you can open it in CodeSandbox instantly by visiting:

```
https://codesandbox.io/import/github/YOUR_USERNAME/employee-training-app
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Deploy to Vercel (optional)

1. Connect your GitHub account to Vercel (https://vercel.com).
2. Import the `employee-training-app` repository and deploy (Vercel detects Vite automatically).

---

If you'd like, I can now:
- **(A)** Walk you through each terminal command while you do it (I’ll wait for your “done” after each step), or
- **(B)** Give you the one-line `gh` command and full commands to paste in your terminal.

Which do you prefer?