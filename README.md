# Vibhu Dhunna — Editable Web Resume

A responsive, animated, static portfolio website. No React, Node.js, database or paid hosting is required.

## Files
- `index.html` — page structure
- `style.css` — colours, fonts, layout and animations
- `data.js` — **edit this file to change your resume content**
- `script.js` — fills the page from `data.js` and controls animation/navigation

## Preview on your computer
1. Extract the ZIP.
2. Open the `vibhu-web-resume` folder.
3. Double-click `index.html` to preview it in your browser.
4. For a local development server, open the folder in VS Code and use the Live Server extension.

## Update your details
Open `data.js` in VS Code or Notepad. Update the text in `window.RESUME_DATA`.
- Add a new experience object to `experience`.
- Add a new project object to `projects`.
- Add or remove skills in `skills`.
- Replace `#` in `links.linkedin` and `links.github` with your actual profile URLs.
- To hide a project link until you have a public URL, leave it as `#`.

Keep commas between objects/items. Do not remove the surrounding quotation marks.

## Deploy using Cloudflare Pages + GitHub
1. Create/sign in to GitHub and create a new repository, e.g. `vibhu-web-resume`.
2. Upload the extracted website files to the repository's root (make sure `index.html` is at the root, not inside an extra nested folder).
3. Open the Cloudflare dashboard: https://dash.cloudflare.com/
4. Go to **Workers & Pages** → **Create application** → continue to **Pages** → **Import an existing Git repository**.
5. Connect GitHub, choose your repository, then select **Begin setup**.
6. For this plain HTML/CSS/JS project, use:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: leave blank (or `exit 0` if the dashboard requires a command)
   - Build output directory: `.` (repository root)
7. Select **Save and Deploy**. Cloudflare will give you a `*.pages.dev` address.
8. Whenever you edit `data.js` and push/commit the change to GitHub, Cloudflare automatically redeploys the site.

## Git commands (optional)
Run these in the project folder after creating an empty GitHub repository:
```bash
git init
git add .
git commit -m "Create web resume"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vibhu-web-resume.git
git push -u origin main
```
After later edits:
```bash
git add .
git commit -m "Update resume"
git push
```

## Before publishing
Check your phone number and email visibility. A public portfolio can be viewed and indexed by anyone. Consider publishing only your professional email and LinkedIn link, and removing the phone number from `data.js` if you do not want it public.
