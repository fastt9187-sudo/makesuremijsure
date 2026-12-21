// sw.js : ไฟล์นี้ทำหน้าที่ล้างข้อมูลเก่าของโหมดแอป แล้วปิดตัวเอง
// เว็บนี้เป็นเว็บธรรมดา ไม่ต้องมีโหมดออฟไลน์อีกต่อไป

// ขั้นที่ 1: เริ่มทำงานทันที
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

// ขั้นที่ 2: ลบที่เก็บไฟล์เก่าทุกอัน แล้วยกเลิกตัวเอง
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      var deletes = [];
      for (var i = 0; i < names.length; i++) {
        deletes.push(caches.delete(names[i]));
      }
      return Promise.all(deletes);
    }).then(function () {
      return self.registration.unregister();
    })
  );
});
