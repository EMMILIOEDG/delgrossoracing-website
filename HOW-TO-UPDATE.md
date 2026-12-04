# How to update delgrossoracing.com

Your site works like this: **GitHub (your files) → Netlify (builds automatically) → delgrossoracing.com**.
Change a file on GitHub, click **Commit**, and the site updates by itself in about 1 minute.

Repo: https://github.com/EMMILIOEDG/delgrossoracing-website

---

## A. Upload this new version (one time)

1. Unzip `delgrossoracing-site.zip` on your computer.
2. Open the repo on GitHub.
3. **Delete the old files first** (open each one, click the ⋯ menu, then **Delete file**, then **Commit**):
   - all the `.txt` files (README, checklists)
   - `news.html`, `post.html`, `thank-you.html`, `hero.jpeg`
   - the folders `admin/` and `data/`
   - inside `post/`: `index.html`, `dddd`, `grinding-through-zandvoort-a-weekend-of-progress/`, `venezuelan-podium-at-silverstone/`
   - inside `assets/js/`: `news.js`, `identity.js`, `forms.js`
   - Tip: GitHub can't delete folders in one click. Easier: ask me to connect directly and I'll do it all for you.
4. Click **Add file → Upload files**, and drag in **everything inside** the unzipped folder (not the folder itself).
5. Click **Commit changes**. Wait 1 minute, then open delgrossoracing.com on your phone.

Your old photos in `assets/` (p1.jpg, p2.jpg…) can stay; the new site uses the smaller versions in `assets/img/`.

---

## B. Change some text

1. On GitHub, open the file (e.g. `index.html` for the homepage).
2. Click the ✏️ pencil icon.
3. Press **Ctrl+F** (Cmd+F on Mac) and search for the words you want to change.
4. Every text appears **twice**: once with `data-en` (English) and once with `data-es` (Spanish). Change both.
5. Click **Commit changes**.

## C. Add a photo

1. Make it small first: max 1600 px wide, JPG (use squoosh.app, it's free).
2. GitHub → open `assets/img/` → **Add file → Upload files**. Use a simple name like `gb3-spa-podium.jpg` (no spaces).
3. Use it with: `<img src="/assets/img/gb3-spa-podium.jpg" alt="Short description" loading="lazy">`

## D. Add a news post

The easiest way: send me the news (text, results, photos) and I'll make the page.
To do it yourself:
1. Open any post folder, e.g. `post/oulton-park-second-gb4-podium/index.html`, and copy all of its text.
2. **Add file → Create new file**. Name it `post/your-new-title/index.html` (the slash makes the folder).
3. Paste, then change the title, date, photo and the text in **both** the `data-en` and `data-es` blocks.
4. Add a card for it at the top of `news/index.html` (copy an existing `<a class="card">…</a>` block).
5. Commit.

## E. If something breaks

- On GitHub, open **Commits**, open the last good one, and click **Revert**. Or send me a screenshot.
- Netlify → **Deploys** shows whether the last update went live.

## Golden rules
- Results: only from the official MSV / TSL timing classification.
- Always update English **and** Spanish.
- Venezuela, Italy and Belgium are always shown equally.
