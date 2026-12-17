'use strict';
const CACHE='mng-public-install-demo-20261217-v2';
const PATHS=['./','./index.html','./app.js','./style.css','./app.js?v=2','./style.css?v=2','./manifest.webmanifest','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/logo.jpg'];
const publicURLs=new Set(PATHS.map(p=>new URL(p,self.location.href).href));
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(PATHS)));self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mng-public-install-demo-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})());});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||!publicURLs.has(req.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response}catch(err){const cached=await cache.match(req);if(cached)return cached;throw err}
 })());
});
