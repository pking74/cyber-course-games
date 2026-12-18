# Cyber Course Games

Optional, **ungraded** browser practice games for two undergraduate courses:

- **CYB 400** Kubernetes Administration and Security
- **CYB 331** Cloud Security

The games are practice between lessons. Playing a game is not evidence that a student can do
the work on a real system, so the games are not graded. Labs and other graded work remain the
assessments.

Each game is a static, self-contained web page: no build step, no CDN, no login, no cookies,
no analytics, and no data collection. No audio is required.

## Games

| Folder | Course | Topic | Status |
| --- | --- | --- | --- |
| [`cyb400-reconciliation/`](cyb400-reconciliation/) | CYB 400, Week 1 | Declarative model and reconciliation: you are the controller loop | Pilot |
| _(room for later games)_ | CYB 400 / CYB 331 | Scheduler placement, RBAC least privilege, Pod triage, shared responsibility, IAM policy evaluation, public storage exposure, audit-log timelines | Planned |

The root `index.html` lists the games.

## Layout

```
.
├── index.html                 # list of games
├── cyb400-reconciliation/     # one folder per game; each has its own index.html
│   └── index.html
├── server.js                  # zero-dependency static server used by Railway
├── package.json               # npm start -> node server.js
├── railway.json               # Railway build/deploy settings
├── LICENSE                    # MIT
└── THIRD_PARTY_NOTICES.md     # Game-Anything credit (MIT)
```

To add a game, create a new folder with an `index.html` and add a card to the root `index.html`.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```sh
npm start          # http://localhost:8080 (uses $PORT if set)
```

## Use in Moodle

- **Link:** add a URL resource pointing to the game's address on the deployed site.
- **Embed:** the server sends no `X-Frame-Options` or `Content-Security-Policy: frame-ancestors`
  header, so a game can be embedded with an `<iframe>` in a Moodle Page or Label, if the site
  settings allow it.
- **Upload as a file:** each game is one self-contained `index.html`. Upload the game folder as a
  File resource, or zip it. It also runs offline when opened directly from a folder.

## Deployment

The Railway service is connected to this repository's `main` branch, so pushes redeploy.
Railway builds with Railpack (Node detected from `package.json`) and starts `node server.js`.

## Credits

Designed with the workflow of [Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT License).
See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

[MIT](LICENSE)
