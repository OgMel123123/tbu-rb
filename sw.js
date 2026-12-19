var CACHE_NAME='tbu-v14-tickets';
var FILES=['./','index.html','manifest.json'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE_NAME).then(function(c){return c.addAll(FILES)}));
 self.skipWaiting();
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){
  return Promise.all(k.filter(function(n){return n!==CACHE_NAME}).map(function(n){return caches.delete(n)}));
 }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 e.respondWith(
  fetch(e.request,{cache:'no-store'}).then(function(res){
   if(res&&res.status===200){
    var cl=res.clone();
    caches.open(CACHE_NAME).then(function(c){c.put(e.request,cl)});
   }
   return res;
  }).catch(function(){
   return caches.match(e.request).then(function(r){
    return r||(e.request.mode==='navigate'?caches.match('./'):Response.error());
   });
  })
 );
});
