@echo off
node -v
npm -v
npm init -y
npm install express mysql2 dotenv
node setupDB.js
