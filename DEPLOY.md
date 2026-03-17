# Deploy & share the prototype (password-protected)

This walks you through getting the prototype on GitHub, deploying it to Vercel, and sharing a private link with a coworker.

---

## 1. Get the code on your Git host

Repo name: **`3.16-oai-onsite-prototype`**. The prototype folder is already a git repo with `origin` set.

### 1a. Create the repo on Credit Karma code host

1. Go to [code.corp.creditkarma.com/nate-polland-ck](https://code.corp.creditkarma.com/nate-polland-ck).
2. Create a **new project/repository**.
3. Name it **`3.16-oai-onsite-prototype`**.
4. Create it **empty** (no README, .gitignore, or license—we already have a .gitignore).

### 1b. Push from Cursor

1. In Cursor, open the **terminal** (e.g. **View → Terminal** or `` Ctrl+` ``).
2. Push (remote is already set):

   ```bash
   cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
   git push -u origin main
   ```

   Sign in when your Git host prompts for credentials.

---

## 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (choose **Continue with GitHub**).
2. Click **Add New…** → **Project**.
3. **Import** the repo you just pushed (e.g. `3.16-oai-onsite-prototype`). Vercel will detect Next.js.
4. Leave **Root Directory** as `.` (the repo root is the prototype).
5. Click **Deploy**. Wait for the first build to finish.

---

## 3. Turn on password protection

1. In Vercel, open your project → **Settings** → **Environment Variables**.
2. Add:
   - **Name:** `NEXT_PUBLIC_PROTOTYPE_PASSWORD`
   - **Value:** a password you’ll share (e.g. `ck-demo-2025`)
   - **Environment:** Production (and Preview if you want preview URLs protected too).
3. Save.
4. Go to **Deployments**, open the **⋯** on the latest deployment, and choose **Redeploy** so the new variable is used.

---

## 4. Share with your coworker

1. Copy the production URL (e.g. `https://ck-a2a-prototype.vercel.app`).
2. Send them:
   - The link
   - The password you set in step 3
3. They open the link, enter the password once, and a cookie keeps them in for 7 days.

---

## Quick reference

| Step            | Where        | What to do |
|----------------|-------------|------------|
| Create repo    | code.corp.creditkarma.com | New repo `3.16-oai-onsite-prototype`, empty |
| Push code      | Cursor terminal | `git push -u origin main` (remote already set) |
| Deploy         | Vercel      | Import repo → Deploy |
| Password       | Vercel      | Settings → Environment Variables → Redeploy |
| Share          | You         | Send URL + password |

---

## Updating the prototype later

After you change the code in Cursor:

```bash
cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
git add .
git commit -m "Describe your change"
git push
```

Vercel will automatically build and deploy the new version. The same URL and password keep working.
