// Lưu app để mở được cả khi không có mạng
const C='tu-moi-v5';
const FILES=['./','./index.html','./manifest.json','./vi-du.js?v=5','./cum-tu.js?v=5','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
// Mạng trước (bỏ qua bộ nhớ đệm của trình duyệt để luôn lấy bản mới), không có mạng thì dùng bản đã lưu
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  const net=same?fetch(r.url,{cache:'no-cache'}):fetch(r);
  e.respondWith(net.then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true}))));
});
