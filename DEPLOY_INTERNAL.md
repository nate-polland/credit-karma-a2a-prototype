# Running inside Credit Karma

Ways to run the prototype on internal CK infrastructure (no Vercel).

---

## Option A: Docker (recommended for most internal platforms)

Build and run with Docker. Any CK platform that runs containers (e.g. internal K8s, ECS, or “run this image”) can use this.

**Build the image (from this folder):**
```bash
docker build -t 3.16-oai-onsite-prototype .
```

**Run locally:**
```bash
docker run -p 3000:3000 3.16-oai-onsite-prototype
```

Then open **http://localhost:3000**. To set the password gate, pass an env var:
```bash
docker run -p 3000:3000 -e NEXT_PUBLIC_PROTOTYPE_PASSWORD=your-secret 3.16-oai-onsite-prototype
```

**Push to your internal registry** (example; use your actual registry URL):
```bash
docker tag 3.16-oai-onsite-prototype your-registry.creditkarma.com/nate-polland-ck/3.16-oai-onsite-prototype:latest
docker push your-registry.creditkarma.com/nate-polland-ck/3.16-oai-onsite-prototype:latest
```

Then create a service in your internal platform that uses this image and exposes port 3000.

---

## Option B: Node on a server or internal “run app” platform

If your platform runs **Node** (not just static files) and can run commands from the repo:

1. **Build:** `npm ci && npm run build`
2. **Start:** `npm run start` (serves on port 3000 by default)
3. Set **`NEXT_PUBLIC_PROTOTYPE_PASSWORD`** in the environment if you want the password gate.

Use the same steps in your pipeline or “run” config (e.g. build command = `npm ci && npm run build`, start command = `npm run start`).

---

## Option C: Static export (no Node at runtime)

If you can only host **static files** (e.g. internal S3, file server, or static site host):

1. **Build static output:**
   ```bash
   npm ci
   npm run build:static
   ```
2. Upload the **`out/`** folder to your static host and point the site/document root at it. No server process needed.

To enable the password gate for a static build, set the env var when building:
   ```bash
   NEXT_PUBLIC_PROTOTYPE_PASSWORD=your-secret npm run build:static
   ```
   (Then upload the `out/` folder as above.)

---

## Password (all options)

- **No env set** → app loads with no gate (good for local/dev).
- **Set `NEXT_PUBLIC_PROTOTYPE_PASSWORD`** → visitors must enter that password once; cookie keeps them in for 7 days.

Use the same variable in your internal platform’s env config, Docker `-e`, or pipeline secrets.
