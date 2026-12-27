# SwitchQuest

SwitchQuest is a gamified interview-preparation tracker for job seekers preparing for software engineering interviews. Players work through DSA, low-level design (LLD), and high-level design (HLD) quests. Google sign-in keeps their profile and progress in Firebase. An admin can review all player progress and publish the shared syllabus.

Live app: [https://switchquest.web.app](https://switchquest.web.app)

## Functional use cases

### Player

- Sign in with Google. On first sign-in, choose a target date for the job switch.
- Choose an avatar and update the switch target date later.
- Open any of the three levels. Beginner, Experienced, and Expert are available from the start.
- Practice the built-in syllabus:
  - **DSA:** 150 LeetCode questions split 50 / 60 / 40 across the three levels. Each question includes a topic, difficulty, company signal, and LeetCode link.
  - **LLD:** 20 design quests split 7 / 7 / 6, plus 15 conceptual trails with 15 prompts each, distributed five trails per level.
  - **HLD:** 20 system-design quests split 5 / 8 / 7. Each has scope notes and a reference link.
- Save notes and status for each quest. DSA, LLD design, and HLD design quests need a GitHub repository link to count as submitted. LLD theory prompts do not need a GitHub link.
- View personal completion totals and XP on the progress board. Saved progress remains associated with the Google account across sessions.

### Admin

The account configured as the syllabus admin opens the admin view after sign-in. It provides:

- **Players:** a read-only view of all accounts, including email, display name, avatar, UID, switch target, join date, last login, last activity, XP, and progress by level. Use **Refresh users** to reload the roster.
- **Syllabus:** edit and publish the shared syllabus JSON. Changes are stored in Firestore and appear for signed-in players.
- **Log out.** Admin accounts do not enter the player quest flow.

The admin email is configured in both `firebase-config.js` and `firestore.rules`. Keep those values in sync when changing the admin.

## Technical use cases

### Sign-in and profile lifecycle

1. Firebase Authentication signs the player in with Google.
2. The app reads `users/{uid}`. If it is a new account, it creates a profile document.
3. First-time players save a target date. The app updates `lastLoginAt` on every sign-in.
4. Profile and quest snapshots keep the current session in sync with Firestore.

### Quest progress lifecycle

1. The app builds task cards from the built-in catalog or the published Firestore syllabus.
2. Saving a task writes its status, notes, GitHub link, and timestamp to `users/{uid}/quests/{questId}`.
3. Completion counts and XP are calculated from the current syllabus and the user’s saved quest records.

### Shared syllabus lifecycle

1. The built-in catalog is the fallback when no current catalog document is published.
2. The admin edits the JSON in the **Syllabus** screen and saves it.
3. The app writes the versioned document to `appConfig/syllabus`; active clients receive the updated document through Firestore.
4. Keep quest and topic IDs stable when editing titles or links to preserve references to saved progress.

### Admin roster lifecycle

The admin queries the `users` collection and reads each user’s `quests` subcollection. Firestore rules allow the configured admin to read these records. Profile edits and quest writes remain limited to the record owner.

## Technology

| Area | Technology |
| --- | --- |
| Languages | HTML, CSS, JavaScript (ES modules) |
| UI framework | None; the interface uses browser-native JavaScript and DOM APIs |
| Authentication | Firebase Authentication with Google provider |
| Database | Cloud Firestore |
| Browser SDK | Firebase modular JavaScript SDK 13.4.0, loaded from `gstatic` |
| Hosting | Firebase Hosting |
| Access control | Cloud Firestore Security Rules |
| External learning links | LeetCode, Hello Interview, and curated GitHub references |

This is a static web app. It has no server API, build pipeline, or JavaScript framework. Firebase SDK modules load directly in the browser, so installing npm packages is not required to run or deploy this version.

## Project structure

```text
interview-quest/
├── index.html             # Page structure and responsive styling
├── app.js                 # UI, Firebase Auth, Firestore reads and writes
├── question-bank.js       # LLD theory prompts and shared question helpers
├── updated-syllabus.js    # Version 2 DSA, LLD, and HLD catalog
├── firebase-config.js     # Firebase Web App config and admin email
├── firestore.rules        # Firestore read/write access rules
├── firebase.json          # Hosting and Firestore deployment configuration
├── .firebaserc            # Default Firebase project alias
├── .gitignore             # Excludes Firebase cache and generated files
└── vercel.json            # Optional Vercel static-hosting config
```

## Firestore data model

| Path | Contents | Access |
| --- | --- | --- |
| `users/{uid}` | Display name, email, avatar, target date, start date, creation time, and last login | Owner read/write; admin read |
| `users/{uid}/quests/{questId}` | Quest status, notes, GitHub link, and update time | Owner read/write; admin read |
| `appConfig/syllabus` | Shared syllabus JSON, catalog version, editor UID, and update time | Signed-in read; configured admin write |

Firestore documents are created by the app as accounts sign in and quests are saved. No collections need to be added manually in the Firebase Console.

## Local development

### Prerequisites

- A Firebase project with Google sign-in enabled.
- A Cloud Firestore database.
- `localhost` listed in Firebase Authentication’s authorized domains.
- Python 3 or another static file server.

### Run locally

From this folder, start a static server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Do not open `index.html` directly with `file://`; Firebase sign-in requires localhost or HTTPS.

## Firebase setup and deployment

The Firebase Web App settings for project `switchquest` are in `firebase-config.js`. Web app config is intended for client-side code; do not place a Firebase service-account key or private key in this repository.

Before the first sign-in, enable **Authentication → Sign-in method → Google**, create Firestore, and authorize the local or deployed hostname. Then deploy from this folder:

```powershell
firebase login
firebase deploy --only firestore:rules,hosting --project switchquest
```

If the admin email or rules change, redeploy both services. To publish a newly updated built-in syllabus to Firestore, sign in as the configured admin, open **Syllabus**, and save the displayed JSON once.

## GitHub

The app stores a player-provided GitHub repository URL as quest evidence. It does not use the GitHub API, read repository contents, or automatically sync commits.

## Security notes

- `firebase-config.js` contains public Firebase Web App configuration, not a service-account credential.
- Firestore Security Rules protect user and quest data. Do not rely on hidden UI buttons as an access-control boundary.
- The admin can read users’ profile and quest data for the Players dashboard. Only owners can edit their profiles or quest records.
- Keep `firebase-config.js` and `firestore.rules` admin email values aligned.
