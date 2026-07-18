# Adish & Haritha — Wedding (Groom side)

Static wedding invitation site. Ready for **Netlify**.

## Structure

```
wedding-adish/
├── index.html          # Main page
├── styles.css          # Styles
├── script.js           # Scroll animations
├── netlify.toml        # Netlify config
├── couple.jpg          # Hero photo
├── guruvayoor.png      # Temple artwork
├── moment-01.jpg … 04  # Moments gallery
└── .gitignore
```

## Deploy on Netlify

1. Push this repo to GitHub (done if you followed the push steps).
2. Go to [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Choose **GitHub** → select `anandhu12072002/wedding-adish`.
4. Settings:
   - **Build command:** leave empty (or use the one in `netlify.toml`)
   - **Publish directory:** `.` (site root)
5. Click **Deploy site**.

Your live URL will look like `https://something.netlify.app`.

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
npx serve .
```
