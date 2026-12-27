# Cyber Course Games

Optional, **ungraded** browser practice games for two undergraduate courses:

- **CYB 400** Kubernetes Administration and Security
- **CYB 331** Cloud Security

The games are practice between lessons. Playing a game is not evidence that a student can do
the work on a real system, so the games are not graded. Labs and other graded work remain the
assessments.

Each game is a static, self-contained single offline HTML page: no build step, no CDN, no login,
no cookies, no analytics, and no data collection. No audio is required.

## Games

| Folder | Course | Topic | Status |
| --- | --- | --- | --- |
| [`cyb400-reconciliation/`](cyb400-reconciliation/) | CYB 400, Week 1 | Declarative model and reconciliation: you are the controller loop | Live |
| [`cyb400-rbac/`](cyb400-rbac/) | CYB 400, Week 7 | Least Privilege: RBAC Policy Builder (Roles, ClusterRoles, Bindings) | Live |
| [`cyb400-scheduler/`](cyb400-scheduler/) | CYB 400, Week 9 | Node Fit: kube-scheduler requests, nodeSelector, taints & tolerations | Live |
| [`cyb400-pod-triage/`](cyb400-pod-triage/) | CYB 400, Week 10 | Pod Triage: diagnose ImagePullBackOff, Pending, CrashLoopBackOff, OOMKilled | Live |
| [`cyb331-shared-responsibility/`](cyb331-shared-responsibility/) | CYB 331, Module 1 | Who Owns the Control? Shared Responsibility Sorter (IaaS, PaaS, SaaS) | Live |
| [`cyb331-public-storage/`](cyb331-public-storage/) | CYB 331, Module 4 | Bucket Lockdown: S3 Block Public Access, ACLs, and Bucket Policies | Live |
| [`cyb331-iam-deny/`](cyb331-iam-deny/) | CYB 331, Module 9 | Policy Evaluator: IAM explicit deny, implicit deny, SCPs & boundaries | Live |
| [`cyb331-cloudtrail/`](cyb331-cloudtrail/) | CYB 331, Module 9 | Trail Hunter: CloudTrail incident timeline investigation | Live |

The root `index.html` lists all eight games.

## Layout

```
.
├── index.html                        # directory of all 8 games
├── cyb400-reconciliation/index.html  # CYB 400 Week 1
├── cyb400-rbac/index.html            # CYB 400 Week 7
├── cyb400-scheduler/index.html       # CYB 400 Week 9
├── cyb400-pod-triage/index.html      # CYB 400 Week 10
├── cyb331-shared-responsibility/index.html # CYB 331 Module 1
├── cyb331-public-storage/index.html  # CYB 331 Module 4
├── cyb331-iam-deny/index.html        # CYB 331 Module 9
├── cyb331-cloudtrail/index.html      # CYB 331 Module 9
├── server.js                         # zero-dependency static server used by Railway
├── package.json                      # npm start -> node server.js
├── railway.json                      # Railway build/deploy settings
├── LICENSE                           # MIT
└── THIRD_PARTY_NOTICES.md            # Game-Anything credit (MIT)
```

## Run locally

Open `index.html` (or any game's `index.html`) directly in a browser, or serve the folder:

```sh
npm start          # http://localhost:8080 (uses $PORT if set)
```

## Use in Moodle

- **Link:** add a URL resource pointing to the game's address on the deployed site.
- **Embed:** the server sends no `X-Frame-Options` or `Content-Security-Policy: frame-ancestors`
  header, so a game can be embedded with an `<iframe>` in a Moodle Page or Label, if site settings allow it.
- **Upload as a File resource:** each game is a single self-contained HTML file with zero external dependencies. Upload it directly as a Moodle **File** resource (set Appearance -> Open or In pop-up), not pasted into a Moodle Page.

## Deployment

The Railway service is connected to this repository's `main` branch, so pushes redeploy automatically.
Railway builds with Railpack (Node detected from `package.json`) and starts `node server.js`.

## Credits

Designed with the workflow of [Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT License).
See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

[MIT](LICENSE)
