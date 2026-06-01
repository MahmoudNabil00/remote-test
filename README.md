# Practice — Module Federation Remote

Angular 19 micro-frontend remote for **ProjectFlow**. Exposes federated routes consumed by the shell via `loadRemoteModule` from `@angular-architects/module-federation`.

## Federation contract

| Field | Value |
|-------|--------|
| Container `name` | `practice` |
| `exposedModule` | `./Routes` |
| Export | `routes` (`Routes`) |
| `type` | `'module'` |
| Dev `remoteEntry` | `http://localhost:4205/remoteEntry.js` |
| Prod `remoteEntry` | `https://your-practice.netlify.app/remoteEntry.js` |
| Shell route segment | `practice` (e.g. `/practice/list`) |
| Display title | Practice |

## Host registration (ProjectFlow shell)

Register this remote in the shell’s MF config (do not change the shell from this repo):

```typescript
loadRemoteModule({
  type: 'module',
  remoteEntry: 'http://localhost:4205/remoteEntry.js', // prod: https://your-practice.netlify.app/remoteEntry.js
  exposedModule: './Routes',
}).then((m) => m.routes);
```

## Development

```bash
npm install
npm start
```

- Remote only: http://localhost:4205/list
- With shell: run ProjectFlow on http://localhost:4200 and open http://localhost:4200/practice/list

## Build & deploy (Netlify)

### 1. Push this repo to GitHub (or GitLab / Bitbucket)

```bash
git add .
git commit -m "Prepare practice remote for Netlify"
git push origin main
```

### 2. Create the Netlify site

**Option A — Netlify UI (recommended)**

1. Go to [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
2. Connect your Git provider and select this repository.
3. Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `dist/remote-practice`
4. Click **Deploy site**.

**Option B — Netlify CLI**

```bash
npm install -g netlify-cli
netlify login
netlify init          # link folder to a new or existing site
netlify deploy --prod # build + publish
```

### 3. Verify the remote entry

After deploy, open (replace with your site name):

`https://<your-site>.netlify.app/remoteEntry.js`

You should see JavaScript (not HTML). CORS headers are set in `netlify.toml` so the shell on another domain can load it.

Optional: rename the site under **Site configuration → Domain management** (e.g. `practice-remote.netlify.app`).

### 4. Point the ProjectFlow shell at production

In the **host** app only, set the production `remoteEntry` to your Netlify URL:

```typescript
loadRemoteModule({
  type: 'module',
  remoteEntry: 'https://<your-site>.netlify.app/remoteEntry.js',
  exposedModule: './Routes',
}).then((m) => m.routes);
```

Use env-specific config in the shell (dev: `http://localhost:4205/remoteEntry.js`, prod: Netlify URL). Rebuild and redeploy the **shell** after changing that URL.

### 5. Local production check (before Netlify)

```bash
npm run build
npx serve dist/remote-practice -l 4205
```

Then open `http://localhost:4205/remoteEntry.js` and test the shell against that URL.

### Build output

`dist/remote-practice/` includes `remoteEntry.js` and hashed chunks. Do not deploy only `remoteEntry.js` — deploy the whole folder (Netlify publish dir above).

## Stack

- Angular ^19.2
- `@angular-architects/module-federation` ^19
- `ngx-build-plus` ^19
- Webpack Module Federation (not Native Federation)
