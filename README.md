# Computer Engineering Portfolio

## 1. Personalize the website
Open `index.html` in VS Code and replace:
- `Your Name` with your full professional name.
- `your.email@example.com` with your email address.
- `yourusername` in the GitHub and LinkedIn links with your profile usernames.
- The internship organization and date placeholders with accurate information.

Review the skills and project descriptions. Keep only technologies and claims you can explain confidently. Add your actual role and contributions to the Assiscan project.

## 2. Add your pictures
Put your image files inside the `images` folder. Use these exact names (or update the matching `src` in `index.html`):
- `profile.jpg` — your professional portrait
- `assiscan.jpg` — a screenshot or photo of the Assiscan system
- `maze-bot.jpg` — your maze-solving robot
- `drowsiness-system.jpg` — the webcam / ESP32 / buzzer project

The image paths in the HTML are relative paths, for example:
`<img src="images/profile.jpg" alt="Portrait of Your Name">`

JPG, PNG, and WEBP are suitable. If you use another extension, such as `profile.png`, change the matching filename in `index.html` too. Use lowercase filenames without spaces. Keep the `images` folder and its files when uploading to GitHub.

## 3. Add your resume PDF
Put your resume PDF beside `index.html` (not inside `images`) and name it `resume.pdf`.

## 4. Preview locally
Open the folder in VS Code. You can double-click `index.html` to preview it, or use the Live Server extension.

## 5. Publish with GitHub Pages
1. Create a GitHub repository named `YOURUSERNAME.github.io` (replace with your actual GitHub username).
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, the `images` folder and `resume.pdf` (if ready).
3. In the repository, open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. After GitHub Pages finishes deploying, visit `https://YOURUSERNAME.github.io/`.

Before publishing, replace all placeholders and check the site on both desktop and mobile.
