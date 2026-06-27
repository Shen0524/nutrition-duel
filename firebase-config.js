/* ============================================================
   Firebase 設定檔（沿用 food-duel 專案）
   ------------------------------------------------------------
   與食安對決共用同一個 Firebase 專案，靠 config.js 的 topic="nutrition"
   命名空間區隔資料，統計不會混在一起。
   這些是前端公開設定值，並非密碼。
   ============================================================ */
const firebaseConfig = {
  apiKey: "AIzaSyA7DT-yTUIJiNcCiKh2Fj0CEaBrmvdpcEM",
  authDomain: "food-duel.firebaseapp.com",
  databaseURL: "https://food-duel-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "food-duel",
  storageBucket: "food-duel.firebasestorage.app",
  messagingSenderId: "156556716606",
  appId: "1:156556716606:web:94edec1a66863d3eed7f6f",
  measurementId: "G-CZB6KCX4H1"
};

window.firebaseConfig = firebaseConfig;
