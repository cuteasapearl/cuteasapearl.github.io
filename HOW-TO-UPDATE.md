# Natasha Morini website: how it works and how to update it

Your website is now a plain folder of files, kept in the GitHub repository **cuteasapearl/cuteasapearl.github.io** (https://github.com/cuteasapearl/cuteasapearl.github.io). Until your domain is switched over, you can see it at https://cuteasapearl.github.io. There is no monthly fee, no builder, and nothing to log in to except GitHub. GitHub stores the files and shows them to the world for free (this is called "GitHub Pages"). Your domain stays at GoDaddy.

## What's in the folder

| File or folder | What it is |
|---|---|
| `index.html` | The home page (the four colored Work banners) |
| `experiential.html`, `graphic-design.html`, `friendly-favors.html`, `person-projects.html` | The four grids of project thumbnails |
| `st3.html`, `bdde.html`, `the-witcher.html` … | One file per project (the file name is the web address, so `st3.html` is natashamorini.com/st3) |
| `about.html` | The **Press** page (Squarespace named it "about", so the address stays the same) |
| `new-page.html` | The **About** page |
| `resume.html` | Your resume page |
| `images/` | All the pictures, one folder per page |
| `css/style.css` | Colors, fonts, and spacing for the whole site |
| `js/site.js` | The phone menu, the image sliders, and the pop-up image viewer |
| `fonts/` | The font files |
| `CNAME` | (Appears after going live.) Tells GitHub your domain is www.natashamorini.com. Don't delete it. |

All the web addresses from your Squarespace site still work, so old links people have shared won't break.

## Changing words on a page (easiest way, in your web browser)

1. Go to your website's repository on github.com.
2. Click the page file, for example `new-page.html` for the About page.
3. Click the pencil icon (✏️ "Edit this file") at the top right of the file.
4. Find the words you want to change. You'll see them between tags like `<p>` and `</p>`. Change only the words, not the bits in `< >`.
   - `<p>…</p>` is a paragraph
   - `<strong>…</strong>` is **bold**
   - `<em>…</em>` is *italic*
   - `<br/>` is a line break
   - `<a href="https://…">BuzzFeed</a>` is a link. The address goes in the quotes and the words people click go between the tags.
5. Click the green **Commit changes…** button, then **Commit changes** again.
6. Wait about a minute and refresh your site. The change is live.

If something goes wrong, open the file's **History** on GitHub and you can see and undo every change ever made.

## Adding or swapping a picture

1. Make the picture a reasonable size first: about **1600 pixels wide** for project images (JPG or WebP). Smaller files load faster.
2. On GitHub, open the `images` folder, then the folder for that page (for example `images/bdde`).
3. Click **Add file → Upload files**, drag the picture in, and click **Commit changes**.
4. Open the page's `.html` file, click the pencil, and copy an existing picture line, for example:

   ```html
   <figure class="block image">
     <img src="/images/bdde/my-new-photo.jpg" alt="Short description" loading="lazy">
   </figure>
   ```

   Change `src` to your new file's name. Commit.

To make a picture open larger when clicked, add the word `data-zoom` inside the `<img …>` tag.

## Adding a new project

1. Open an existing project file that has the layout you want (for example `skype.html`) and click the **…** menu, then copy its contents.
2. Click **Add file → Create new file** at the top of the repository. Name it something short, like `new-client.html`. Paste, then change the title, words, and pictures.
3. Upload the project's pictures into a new folder such as `images/new-client/`.
4. Add a thumbnail to the right grid page (for example `graphic-design.html`). Copy one of the blocks that look like this and change the link, picture, and title:

   ```html
   <a class="thumb" href="/new-client">
     <img src="/images/graphic-design/new-client-thumb.jpg" alt="New Client" loading="lazy" width="800" height="600">
     <span class="thumb-title">New Client</span>
   </a>
   ```

Thumbnails are cropped to a 4 × 3 shape, like before.

## Page layout in one minute

Pages use the same 12-column grid Squarespace used. A `<div class="col span-3">` is a quarter of the width, `span-6` is half, `span-9` is three quarters, and `span-12` is the full width. On phones every column stacks on top of the next one automatically. Most projects are a `span-3` text column on the left and a `span-9` picture column on the right.

## Fonts

Squarespace gave your site the font **Futura PT** through its own Adobe Fonts license, and that license ends when you leave Squarespace. The new site uses **Jost**, a free font made to look like Futura, sized to match.

If you have Adobe Creative Cloud, you can use the real Futura PT:
1. Go to fonts.adobe.com, open Futura PT, and click **Add to Web Project**. Name it anything, and add the weights Light (300), Book (400), Medium (500), and Bold (700).
2. Adobe gives you a line that starts with `<link rel="stylesheet" href="https://use.typekit.net/…`.
3. In Adobe's web project settings, add `natashamorini.com` and `www.natashamorini.com` as domains.
4. Ask Claude to add that line to every page, or paste it under the `<link rel="stylesheet" href="/css/style.css">` line in each page. The site already asks for Futura PT first, so it will switch over by itself.

## Going live (one time only)

These are the steps that move your domain from Squarespace to the new site. Do them in this order, and don't cancel Squarespace until the last step.

1. **GitHub repository (done).** The files are in the **public** repository `cuteasapearl.github.io`. (GitHub only hosts free websites from public repositories. Anyone could see the files, but they're the same files anyone can already see by visiting your site.)
2. **Tell GitHub your domain.** In the repository go to **Settings → Pages**. Under "Custom domain", type `www.natashamorini.com` and click Save.
3. **Change the DNS at GoDaddy.** Sign in at godaddy.com, go to **My Products → natashamorini.com → DNS**.
   - Delete the existing **A** records for `@` (these point to Squarespace).
   - Add four **A** records, Name `@`, one for each of these values:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Change the **CNAME** record for `www` so it points to `cuteasapearl.github.io`.
   - Leave any **MX** or **TXT** records alone. Those run your email.
   - Delete any other CNAME records that mention `squarespace` (for example `verify.squarespace.com`).
4. **Wait.** DNS changes usually take under an hour, but can take up to 24 hours.
5. **Turn on HTTPS.** Back in GitHub **Settings → Pages**, once the domain check shows a green tick, tick **Enforce HTTPS**.
6. **Check the site** at https://www.natashamorini.com on your computer and phone.
7. **Only then, cancel Squarespace.** In Squarespace go to **Settings → Billing** and cancel the website plan. Your domain is registered at GoDaddy, so cancelling Squarespace doesn't affect it.

## Things that were left out on purpose

- The "Powered by Squarespace" line at the bottom of each page.
- The Squarespace scripts that loaded on every page.
- Three unlinked Squarespace pages: "Memory Paper" and "Quotes" (both blank) and "Best Dog Day Ever (Copy)", an unused duplicate.

## Why it's faster

- Pictures are WebP (much smaller than JPG/PNG), sized for the screen, and load only when you scroll to them.
- The animated GIFs became animated WebP, cutting them from 82 MB to about 19 MB.
- No Squarespace scripts. Each page loads one small stylesheet and one tiny script.
