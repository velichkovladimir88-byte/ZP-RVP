# Налаштування

Файли: `index.html` (ЗП бійця РВП), `commander.html` (Додаток обліку), `firebase-config.js` (спільний конфіг).
Лежать в одній папці; `manifest.json` та `icon.png` — як і раніше біля `index.html`.

1. Firebase Console → створити проєкт → Build → **Firestore Database** (режим production).
2. Project settings → Your apps → Web → скопіювати `firebaseConfig` у `firebase-config.js`.
3. Firestore → Rules (проста версія без авторизації — будь-хто з посиланням може читати/писати):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /soldiers/{id} { allow read, write: if true; }
    match /plan/{id}     { allow read, write: if true; }
  }
}
```
4. Захостити папку (Firebase Hosting / GitHub Pages) і відкрити `index.html` у бійців, `commander.html` — у командира.

Колекції: `soldiers/{id}` — пише основний додаток; `plan/{id}` — пише командир.
Боєць з'являється у списку, щойно вказав ПІБ у налаштуваннях.
