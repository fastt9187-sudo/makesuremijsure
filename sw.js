// sw.js : ทำให้เว็บเปิดได้แม้ไม่มีอินเทอร์เน็ต
// ถ้าแก้ไฟล์ index.html แล้วอยากให้ทุกคนได้เวอร์ชันใหม่ ให้เปลี่ยนเลข v1 เป็น v2, v3, ...
var CACHE_NAME = "scamcheck-v3";
var FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-180.png"];

// ขั้นที่ 1: ตอนติดตั้ง ให้เก็บไฟล์ทั้งหมดไว้ในเครื่อง
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES);
    })
  );
  self.skipWaiting();
});

// ขั้นที่ 2: ตอนเปิดใช้งาน ให้ลบที่เก็บเวอร์ชันเก่าทิ้ง
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      var deletes = [];
      for (var i = 0; i < names.length; i++) {
        if (names[i] !== CACHE_NAME) {
          deletes.push(caches.delete(names[i]));
        }
      }
      return Promise.all(deletes);
    })
  );
  self.clients.claim();
});

// ขั้นที่ 3: ทุกครั้งที่เปิดไฟล์ ให้ดูในเครื่องก่อน ถ้าไม่มีค่อยโหลดจากเน็ต
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (found) {
      if (found) {
        return found;
      } else {
        return fetch(event.request);
      }
    })
  );
});
