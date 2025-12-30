# Teleprompter Pro

A professional, web-based teleprompter application.

## Features
- **Smart Scrolling**: Adjustable speed and smooth scrolling.
- **Mirror Mode**: Flip text for use with professional teleprompter glass.
- **Responsive**: Works on Phones, Tablets, and Desktops.
- **Customizable**: Adjust font size, margin, and speed.
- **Keyboard Shortcuts**:
  - `Space`: Play/Pause
  - `Up/Down Arrow`: Adjust Speed
  - `Esc`: Exit Teleprompter Mode

## How to Run Locally

### Option 1: Development Mode (Recommended for testing)
1. Open a terminal in this folder.
2. Run `npm run dev`.
3. Open the link shown (e.g., `http://localhost:5173`).

### Option 2: Production Build
1. Run `npm run build`.
2. The `dist` folder now contains your app.
3. You can serve this folder using any static server:
   - `npx serve dist`
   - Or drag the `dist` folder into a hosting provider.

## How to Deploy to GitHub Pages

1. **Create a Repository**:
   - Go to GitHub and create a new public repository (e.g., `my-teleprompter`).

2. **Push Code**:
   - Initialize git in this folder (if not empty):
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/my-teleprompter.git
     git push -u origin main
     ```

3. **Deploy**:
   - Go to your repository **Settings** -> **Pages**.
   - Source: Select `main` branch (or `gh-pages` if you set that up).
   - If using `dist` folder specifically, you might need to use a GitHub Action or the `gh-pages` npm package.
   
   **Easiest Setup for React on GitHub Pages:**
   1. Install gh-pages: `npm install gh-pages --save-dev`
   2. Add this to `package.json` scripts:
      ```json
      "predeploy": "npm run build",
      "deploy": "gh-pages -d dist"
      ```
   3. Run `npm run deploy`.
   4. Your app will be live at `https://YOUR_USERNAME.github.io/my-teleprompter/`.

## Local HTML Usage (Offline)
Note: Due to security policies in modern browsers, you cannot simply double-click `index.html` if it uses ES Modules (which React does).
- **Workaround:** use a lightweight local server like `serve` or VS Code's "Live Server" extension.
