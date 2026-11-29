# Створення APK для «ЗП бійця РВП» через PWABuilder

## Файли (усі в одній папці на хостингу, у корені)
```
index.html                  — додаток бійця
commander.html              — додаток обліку (командир)
firebase-config.js          — конфіг Firebase
manifest.json               — маніфест додатка бійця
manifest-commander.json     — маніфест додатка командира
sw.js                       — service worker (офлайн)
icons/                      — іконки (soldier-* і commander-*)
```

## Вимоги PWABuilder (виконано)
HTTPS-адреса, маніфест з name/short_name/start_url/display/icons 192 і 512 + maskable, service worker, іконка 512.

## Кроки
1. Завантажте всю папку на хостинг (GitHub Pages / Netlify / Firebase Hosting).
2. Відкрийте https://www.pwabuilder.com, вставте адресу `https://…/` (додатка бійця) і натисніть **Start**.
3. Перевірте, що Manifest, Service Worker та Security мають зелені позначки.
4. Натисніть **Package for stores → Android → Generate package**.
5. Заповніть: Package ID (наприклад `ua.orb23.zp`), App name «ЗП бійця РВП», Version 1.0.0; **Signing key: Create new**. Збережіть архів із ключем (`signing.keystore` і пароль) — без нього не можна випускати оновлення.
6. Завантажте ZIP, у ньому будуть `.apk` (для встановлення напряму) і `.aab` (для Google Play).
7. На телефоні дозвольте встановлення з невідомих джерел і встановіть `.apk`.

## Повноекранний режим (без адресного рядка)
Потрібен файл Digital Asset Links за адресою `https://ВАШ-ДОМЕН/.well-known/assetlinks.json`.
PWABuilder дає його у ZIP (`assetlinks.json`) — його треба розмістити в **корені домену**.
- GitHub Pages: працює, лише якщо репозиторій називається `ЛОГІН.github.io` (сайт у корені). Додайте порожній файл `.nojekyll`.
- Netlify / Firebase Hosting: покласти папку `.well-known` з файлом у корінь сайту.
Без цього додаток запуститься, але з адресним рядком зверху.

## Додаток командира
Так само можна зібрати окремий APK: у PWABuilder вставте `https://…/commander.html` (маніфест `manifest-commander.json` підключений).

## Оновлення
Після змін у файлах просто завантажте їх на хостинг — додаток підтягне нову версію сам (service worker). Нова збірка APK потрібна лише при зміні іконки/назви.
