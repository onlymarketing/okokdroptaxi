# Setup
## 1. Sheet + Telegram
1. Telegram la @BotFather -> /newbot -> token copy. Unga bot ku "hi" anuppunga.
2. Browser la https://api.telegram.org/bot<TOKEN>/getUpdates -> "chat":{"id":...} copy.
3. Puthu Google Sheet -> Extensions > Apps Script -> Code.gs paste.
4. Project Settings > Script Properties: BOT_TOKEN, CHAT_ID add pannunga.
5. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone. URL copy.
6. app.js la API, PHONE maathunga.

## 2. GitHub
Puthu public repo -> ella files um upload (Code.gs venaam) -> Settings > Pages > Branch: main / root.
Website: https://onlymarketing.github.io/okokdroptaxi/

## 4. Test
Popup, moonu pages, fare check panni Sheet and Telegram rendum check pannunga.
Code maathina: Deploy > Manage deployments > Edit > New version.
