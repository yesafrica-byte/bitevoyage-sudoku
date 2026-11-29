'use strict';
const CACHE='bv-sudoku-1.2-20261129';
const BASE=new URL('./',self.location.href);
const files=['index.html','launch.html','launch.js','launch.js?v=1.1-20261129','install.html','install.js','install.js?v=1.1-20261129','sudoku-style.css','sudoku-style.css?v=1.0','sudoku-rules.js','sudoku-rules.js?v=1.0','sudoku-app.js','sudoku-app.js?v=1.0','manifest.webmanifest','thumbnail.png','icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','sudoku-worker.js','sudoku-worker.js?v=1.0'];
const absolute=x=>new URL(x,BASE).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(x=>new Request(absolute(x),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('bv-sudoku-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
 const path=u.pathname.slice(BASE.pathname.length),rel=path+u.search;
 if(req.mode==='navigate'&&['','index.html','launch.html','install.html'].includes(path)){
  event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req,{cache:'no-store'});if(r.ok)return r;throw Error('navigation failed')}catch(_){
    if(path==='install.html')return await c.match(absolute('install.html'))||Response.error();
    // Cached game HTML must not send an offline visitor to an unreachable post.
    const hit=await c.match(absolute('index.html'));if(!hit)return Response.error();
    const html=(await hit.text()).replace('<head>','<head><script>window.__BV_SUDOKU_OFFLINE__=true;</script>');
    return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}});
  }})());return;
 }
 if(!files.includes(rel))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);if(/^(manifest\.webmanifest|install\.js|launch\.js)/.test(rel)){try{const r=await fetch(req,{cache:'no-store'});if(r.ok){await c.put(req,r.clone());return r}}catch(_){}}
 const hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r})());
});
