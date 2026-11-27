/* سعد بیٹا — سروس ورکر (cache-first / stale-while-revalidate)
   مقصد صرف انسٹال ایبلٹی اور ایپ شیل کی تیز لوڈنگ ہے۔
   Gemini API اور تصویر والی کالز ہمیشہ نیٹ سے جاتی ہیں (POST ویسے بھی یہاں نہیں آتا)۔ */
const CACHE = 'rafiq-shell-v1';
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then(function(cache){
      return cache.match(req).then(function(hit){
        const net = fetch(req).then(function(res){
          try { if (res && (res.status === 200 || res.type === 'opaque')) cache.put(req, res.clone()); } catch(err){}
          return res;
        }).catch(function(){ return hit; });
        return hit || net;
      });
    })
  );
});
