# Setup: run it, turn on cloud save, put it online (all free)

## 1. Run it on your PC

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # makes the finished site in the dist folder
npm run verify     # checks every exercise's answer with real Python
```

Your progress already saves in your browser. Steps 2 and 3 add cloud save and a public address.

## 2. Connect cloud save (Firebase, about 5 minutes, no credit card)

1. Go to https://console.firebase.google.com and click **Add project**. Name it anything. You can turn Google Analytics off.
2. In the left menu open **Build, Authentication**, click **Get started**, open the **Sign-in method** tab, choose **Google**, turn it on, pick a support email, **Save**.
3. Open **Build, Firestore Database**, click **Create database**, choose **Production mode** and a region near you.
4. In Firestore open the **Rules** tab, delete what is there, paste the full contents of `firestore.rules` from this project, and click **Publish**.
5. Open **Project settings** (the gear), scroll to **Your apps**, click the web icon `</>`, register the app (skip Firebase Hosting), and copy the `firebaseConfig` values.
6. Paste the four values (`apiKey`, `authDomain`, `projectId`, `appId`) into `src/firebaseConfig.ts`.
7. After you know your website address (step 3), open **Authentication, Settings, Authorized domains** and add it (for example `yourname.github.io` or `yourproject.pages.dev`). `localhost` is already allowed.
8. Rebuild and deploy. In the app open **Account** and click **Sign in with Google**.

The config values are not secrets. Your data is protected by Google sign-in and the rules in `firestore.rules`: each person can only read and write their own document.

Free-plan limits (Spark): no credit card and no pause when you are idle. Your progress is one small document, far below the free daily limits.

## 3. Put it online for free

### Option A: Cloudflare Pages (simplest)

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard open **Workers & Pages, Create, Pages, Connect to Git**, pick the repo.
3. Build command `npm run build`. Output directory `dist`. Deploy.
4. Your site is at `https://<project>.pages.dev`. Add that domain in Firebase (step 2.7).

### Option B: GitHub Pages

1. Push this folder to a **public** GitHub repository (free GitHub Pages needs a public repo).
2. In the repo open **Settings, Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
4. Your site is at `https://<your-name>.github.io/<repo>/`. Add `<your-name>.github.io` in Firebase (step 2.7).

## 4. What needs the internet

- The coding exercises download Python for the browser (Pyodide) from `cdn.jsdelivr.net` the first time you run tests. After that your browser caches it.
- Cloud save needs Google sign-in. Without it the app still works and saves in your browser.

## 5. Back up

Open **Account** and use **Download backup** now and then. The file can be imported on another computer.
