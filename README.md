# JZ Multimedia Solutions — Website

This folder is your complete, ready-to-use website. You do not need to know how to code to use it. Everything is already built and all the links already work.

---

## 1. How to open the website on your own computer

1. Unzip this folder if you haven't already.
2. Open the folder **JZ-Multimedia-Solutions-Website**.
3. Double-click **index.html**.
4. It will open in your web browser (Chrome, Safari, Edge, etc.) and you can click through the whole site exactly as visitors will see it.

That's it — no installation, no setup required just to look at it.

---

## 2. How to put the website online

You only need to pick **one** of the three options below. All three are free to start with.

### Option A — Netlify (easiest, recommended)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire **JZ-Multimedia-Solutions-Website** folder onto the page.
3. Netlify will give you a live web address in a few seconds.
4. You can later connect a custom domain (e.g. jzmultimediasolutions.com) from Netlify's "Domain settings."

### Option B — Vercel
1. Go to [https://vercel.com/new](https://vercel.com/new) and create a free account.
2. Choose "Upload" (or drag-and-drop, depending on what Vercel shows you) and select this folder.
3. Vercel will deploy it and give you a live web address.

### Option C — GitHub Pages
1. Create a free account at [https://github.com](https://github.com) if you don't have one.
2. Create a new repository (name it anything, e.g. `jz-multimedia-website`).
3. Upload every file and folder from **JZ-Multimedia-Solutions-Website** into that repository (GitHub's website has an "Add file → Upload files" button — just drag everything in).
4. In the repository, go to **Settings → Pages**.
5. Under "Branch," choose `main` and folder `/ (root)`, then click **Save**.
6. GitHub will give you a live web address after a minute or two (usually `https://yourusername.github.io/jz-multimedia-website/`).

No configuration files need to be edited for any of these — the site works as-is the moment it's uploaded.

---

## 3. Where to replace the logo

Your logo file lives here:

```
assets/logo/jz-logo.png
```

To replace it:
1. Rename your new logo file to exactly `jz-logo.png`.
2. Drop it into the `assets/logo/` folder, replacing the existing file.
3. It will automatically update everywhere the logo appears (every page's header, footer, and browser tab icon) — you don't need to edit any HTML.

**Important:** keep the file name (`jz-logo.png`) and the folder location the same, or the logo will stop showing up. If you want to use a different file name, you would need a developer to update the file paths.

---

## 4. Where to edit the content (text, headings, etc.)

All the text on the site lives directly inside the HTML pages. Open any page with a plain text editor (Notepad, TextEdit, or a free tool like Notepad++ or VS Code) and you'll see the words used on the site in plain English — just find the sentence you want to change and retype it.

Here's what each file controls:

| File | Page |
|---|---|
| `index.html` | Homepage |
| `pages/about.html` | About page |
| `pages/solutions.html` | Solutions / services page |
| `pages/portfolio.html` | Portfolio & industries page |
| `pages/contact.html` | Contact page (form + FAQ) |
| `pages/legal/privacy-policy.html` | Privacy Policy |
| `pages/legal/terms.html` | Terms & Conditions / Business Terms |
| `pages/legal/disclaimer.html` | Disclaimer |

Design settings (colors, fonts, spacing) live in `css/style.css`, and interactive behavior (menu, form, FAQ accordion) lives in `js/script.js`. You shouldn't need to touch either of these to update text or images.

**Tip:** Always edit a copy of a page first, or make a backup of the whole folder before making changes, so you can undo anything if needed.

---

## 5. Folder structure (for reference)

```
JZ-Multimedia-Solutions-Website/
├── index.html                     ← Homepage
├── pages/
│   ├── about.html
│   ├── solutions.html
│   ├── portfolio.html
│   ├── contact.html
│   └── legal/
│       ├── privacy-policy.html
│       ├── terms.html
│       └── disclaimer.html
├── css/
│   └── style.css                  ← All design/styling
├── js/
│   └── script.js                  ← All interactive behavior
└── assets/
    ├── logo/                      ← Your logo lives here
    ├── images/                    ← Add any future photos/graphics here
    └── icons/                     ← Add any future icon files here
```

---

## 6. Summary — what to do right now

1. Unzip the folder.
2. (Optional) Double-click `index.html` to preview it.
3. Go to Netlify, Vercel, or GitHub Pages and upload the whole folder.
4. Your website is live.

If you ever want new pages, new features, or a redesign, hand this same folder to any web developer or designer — everything is organized in a standard way they'll recognize immediately.
