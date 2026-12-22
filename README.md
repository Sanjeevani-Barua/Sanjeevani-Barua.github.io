# Sanjeevani's portfolio – how to edit and publish

## Files
- `index.html` – all the text and sections
- `style.css` – colours and layout (colours are at the top)
- `script.js` – animations (the typing words are in `const roles = [...]`)
- `images/profile-photo.jpg` – your main photo
- `images/life/` – photos for "Life Through My Lens"
- `Sanjeevani_Barua_CV.pdf` – the CV behind the Download CV button

## Add a photo to "Life Through My Lens"
Put the photo in `images/life/`, then in `index.html` copy one `<figure>` block inside `<div class="gallery">` and change the file name and caption.

## Preview
Right-click `index.html` in VS Code → Open with Live Server.

## Publish free on GitHub Pages
1. Create a public repository named exactly `Sanjeevani-Barua.github.io`
2. Upload everything inside this folder (keep the `images` folder)
3. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save
4. Live in 1–2 minutes at https://sanjeevani-barua.github.io
