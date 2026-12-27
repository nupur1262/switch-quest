# SwitchQuest

SwitchQuest signs users in with Google, stores profile/goal dates and per-quest progress in Firestore, and keeps the shared syllabus in a versioned Firestore document. New Google accounts are asked for a switch target date on first sign-in; the date then follows their account.

## Firebase project

The supplied web app config is in `firebase-config.js`. The Google account allowed to edit the shared syllabus is configured there and restricted again by `firestore.rules`.

Before the app can sign in or save data:

1. In Firebase Console for project `switchquest`, enable **Authentication → Sign-in method → Google**.
2. Create a **Cloud Firestore** database.
3. Add `localhost` and the deployed host (such as `switchquest.web.app`) under **Authentication → Settings → Authorized domains**.
4. From this folder, run `firebase login` once, then `firebase deploy --only firestore:rules` to publish the supplied ownership rules.
5. Run `firebase deploy --only hosting` to publish the site, or use `python -m http.server 8000` in this folder for local testing at `http://localhost:8000`.

The app uses Firebase's modular browser SDK directly from `gstatic`, so a build step and `npm install firebase` are not needed. It must be opened from localhost or HTTPS; `file://` does not support the Google auth redirect flow.

## Firestore layout

- `users/{uid}`: Google profile, avatar, target date, and timestamps.
- `users/{uid}/quests/{questId}`: status, notes, GitHub proof link, and update timestamp.
- `appConfig/syllabus`: shared, editable syllabus JSON with a version number and editor metadata.

The syllabus editor appears for `nupurpahuja1262@gmail.com`. Keep question IDs stable when changing titles or links; that keeps existing user progress attached. New questions and topics are stored in Firestore when the admin saves the JSON. Removed questions remain in user quest documents but no longer appear in the current syllabus.

The built-in catalog is revision 2, based on the SwitchQuest question-bank PDF: 150 unique NeetCode 150 DSA questions split 50/60/40; 20 LLD design quests split 7/7/6; and 20 HLD design quests split 5/8/7. DSA cards include topic, difficulty, public company signal, stable DSA-001…DSA-150 catalog IDs, and LeetCode links. LLD/HLD design cards include the expected scope and reference links. The 15 conceptual LLD trails remain available, distributed five per level, with 15 prompts per trail. All three levels are open from the start. Practical tasks require a GitHub repository URL; theory tasks do not.

When the built-in catalog is newer than `appConfig/syllabus`, the app uses the built-in catalog until the syllabus admin publishes it. Sign in as `nupurpahuja1262@gmail.com`, open **Syllabus**, and save the displayed JSON once to publish catalog revision 2 to Firestore for all users. Existing matching DSA progress keeps its stored problem IDs; removed/renumbered quests no longer count toward current syllabus totals.

## Access and privacy

Firebase Web App configuration is designed to be included in browser code. Never add a service-account key to this folder. Firestore rules restrict profile edits and quest writes to the signed-in owner. The configured admin can read all user profiles and quest records for the read-only Players dashboard, and is the only account that can write the shared syllabus. The dashboard shows email, display name, avatar, UID, switch target, account creation, last login, last activity, XP and completion by level. Client-side validation checks GitHub URL shape but cannot verify repository ownership.
