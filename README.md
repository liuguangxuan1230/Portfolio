# Liu GuangXuan Portfolio

Personal portfolio built with plain HTML, CSS and JavaScript, with Firebase-backed project and blog editors. The site uses a dark grid design. The old 3D Work page links to ArtStation and Sketchfab.

## Continue on a Mac

Start with [MAC-HANDOFF.md](MAC-HANDOFF.md), then read [AGENTS.md](AGENTS.md) and all of [HANDOFF.md](HANDOFF.md). The newest handoff checkpoint overrides the historical sections. The Mac guide contains the full project description, configuration steps, file map, approved content, verification limits and a prompt for the next Codex task.

```sh
git clone https://github.com/liuguangxuan1230/Portfolio.git
cd Portfolio
```

Before previewing, restore the existing ignored `firebase-config.js` via a private transfer. Alternatively, copy `firebase-config.example.js` to `firebase-config.js` and fill the existing Firebase web-app settings and authorized admin values. Never put service-account keys, passwords or tokens in this browser file. `.env` is not required by the runtime.

If Python 3 is available:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [the main site](http://127.0.0.1:8765/). A source preview needs no build. The pages load Firebase 8.10.1 from the CDN independently of the npm Firebase package. A configured local preview can reach live Firebase data.

## Current functionality

- [The project catalog](project-catalog.js) retains 24 records. Eleven are public by default and 13 are hidden. Firestore can supplement the catalog.
- Public Projects and Blog are read-only apart from signed-in comment creation. Owner editing is on `/admin/`; editor markup mounts only after the configured owner UID is authenticated. Firestore rules, not client UI checks, enforce write access.
- Main-site editors retain validation, preview, chips and admin-account-scoped recoverable drafts.
- Home and About highlight EchoWorks, Empire AI Teacher Hub, Gridding Factors and PinDou.
- The main Projects page has a draggable reel and a Details panel. Existing case-study links select the matching project in the reel. See [the approved project list](WORK-RECOMMENDATIONS.md) for the full order.
- Explicit image selection, preview and Storage upload in owner editors; Upload and Save/Publish remain separate actions. Live Storage remains unprovisioned/unverified.
- The Blog shows the newest posts first.
- The root Blog combines the selected Linear/Fuwari references with the existing dark-grid identity: rounded cards, topic counts, search, an author sidebar and full-page reading with comments underneath. `blog-page.js` / `blog-page.css` contain the public presentation; `blog-firebase.js` still owns data and comment operations. The owner editor retains its existing layout.
- Article links use `blog.html?post=<existing-document-id>`; optional `q` and `topic` parameters preserve filters. Links support reload and browser history without a hosting rewrite. This client-side routing does not provide per-post server-rendered Open Graph metadata or a server 404 response for unavailable posts.
- Keyboard/drawer/navigation refinements and motion that responds to reduced-motion preferences.

Read [FIREBASE-STORAGE-SETUP.md](FIREBASE-STORAGE-SETUP.md) before configuring or testing live uploads. [storage.rules.example](storage.rules.example) is an example to review and merge, not a deployed ruleset.

## Verification and deployment

The 4 October Mac preview passed responsive read-only checks on the root pages, public-editor gating and signed-out admin redirects. Firestore owner-only write rules were published on 2 October and checked in Rules Playground, but real-auth owner saves, non-owner write denial and comment creation have not been tested end to end. See the latest [HANDOFF.md](HANDOFF.md) checkpoint for current checks and outstanding privacy/schema work; historical local-double tests are not production evidence.

Run `npm run build` to recreate and check `dist/` locally. [The build script](deploy/build-package.mjs) reads the [release list](deploy/package-cloudbase.ps1) of 49 files, including 19 media files. Those include eleven project screenshots, six blog images and two logo files. The local build can use the ignored root `firebase-config.js`.

**A push to `main` triggers production deployment.** [GitHub Actions](.github/workflows/deploy-worker.yml) runs the build with Node 22 and injects the Firebase browser configuration from repository secrets. Wrangler publishes `dist/` to the Cloudflare Worker `liuguangxuan-portfolio` using [wrangler.jsonc](wrangler.jsonc). See [HANDOFF.md](HANDOFF.md) for the latest verification results.

**Do not deploy the repository root.** `firebase.json` now declares only the Firestore rules source and no Hosting target. Use an audited runtime package for hosting. A source push is not evidence of a site deployment; source development does not authorize Firebase writes or hosting changes.

Preserve real content, the established designs, existing Firebase data shapes and user edits. Additional imagery, models and portfolio entries need the owner's approval.
