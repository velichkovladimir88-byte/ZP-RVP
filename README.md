# Налаштування
Див. розмову: Firebase (Firestore + Authentication: Anonymous та Email/Password), правила Firestore з кодом підрозділу та email командира, `firebase-config.js`.

Правила Firestore:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    function isCmd() {
      return request.auth != null && request.auth.token.email in ['EMAIL_КОМАНДИРА'];
    }
    match /soldiers/{id} {
      allow read, delete: if isCmd();
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.code == 'КОД_ПІДРОЗДІЛУ';
      allow update: if request.auth != null
        && resource.data.uid == request.auth.uid
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.code == 'КОД_ПІДРОЗДІЛУ';
    }
    match /plan/{id} { allow read, write: if isCmd(); }
  }
}
```
APK: див. `README_APK.md`.
