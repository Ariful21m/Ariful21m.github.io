# Ariful Islam — Portfolio website

A fast, single-page portfolio. All content lives in **one file: `data.js`**.
No coding, build tools or paid hosting needed.

```
index.html                  ← the design (you rarely need to touch this)
data.js                     ← ALL your content: edit this to update the site
assets/photo.jpg            ← your profile photo
assets/Ariful_Islam_CV.pdf  ← the CV visitors download
```

---

## Put it online for free with GitHub Pages (about 10 minutes, once)

1. Create a free account at **github.com**. Your username is part of your link (yours: `Ariful21m`).
2. Click **+ → New repository**. Name it exactly **`Ariful21m.github.io`**, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Unzip the download first (GitHub does not unpack zip files), then drag in everything from the
   unzipped folder (`index.html`, `data.js`, `README.md`, `.nojekyll` and the `assets` folder), then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   branch **main**, folder **/ (root)**, and click **Save**.
5. After 1–2 minutes your portfolio is live at **https://ariful21m.github.io**.
   Anyone can open it. Put this link on your CV, LinkedIn, Google Scholar, emails and applications.

## Update your portfolio (any time, from a browser or phone)

1. Open your repository on github.com and click **`data.js`**.
2. Click the **pencil icon (Edit)**.
3. Change the text you want. To add a new paper, project or skill, copy an existing `{ ... }` block,
   paste it after a comma, and edit it. Keep the quotes `"..."` and commas as they are.
4. Click **Commit changes**. The live site updates in about a minute.

**Example: add a new publication** (paste at the top of the `publications` list):

```js
{
  title: "Your new paper title",
  venue: "Journal name (Publisher, Scopus Q1)",
  type: "Journal", role: "First author", status: "Published", year: "2027",
  link: "https://doi.org/10.xxxx/xxxxx"
},
```

Remember to update the numbers in `figures` and the `lastUpdated` date too.

**Replace your CV or photo:** open the `assets` folder → **Add file → Upload files** → upload a file
with the **same name** (`Ariful_Islam_CV.pdf` or `photo.jpg`) → **Commit changes**.

**If the page goes blank after an edit:** a comma or quote is probably missing in `data.js`.
Open the file's **History**, compare with the previous version, and fix or revert it.

## Optional extras

- **Custom domain** (e.g. `arifulislam.com`, about $10/year): buy it from any registrar, then add it
  under **Settings → Pages → Custom domain**.
- **Hide your phone number:** set `showPhone: false` in `data.js`.
- **Print / save as PDF:** the page has a clean print layout (Ctrl+P).
