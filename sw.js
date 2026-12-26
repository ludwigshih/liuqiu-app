/* 小琉球你了！Service Worker：App 本體預先快取；字型與 AI 模型用到才快取 */
const VER="liuqiu-1.12.2";
const CORE=["./","index.html","manifest.webmanifest","favicon.svg","favicon-32.png","icon-180.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","logo.svg","guide.html","sign.html","lesson.html","story.jpg","cover.jpg","bgm.mp3","bgm-drum.mp3","yell-boy.mp3","yell-girl.mp3","yell-n.mp3","yell-en-m.mp3","yell-en-f.mp3"];
const MP="liuqiu-mp-1",FONT="liuqiu-fonts-1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(CORE)).then(()=>self.registration.active?null:self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![VER,MP,FONT].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
const cacheFirst=async(req,name)=>{const c=await caches.open(name),hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok||r.type==="opaque")c.put(req,r.clone());return r};
const swr=async(req,name)=>{const c=await caches.open(name),hit=await c.match(req);const net=fetch(req).then(r=>{if(r.ok||r.type==="opaque")c.put(req,r.clone());return r}).catch(()=>hit);return hit||net};
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const u=new URL(req.url);if(/\.mp4$/.test(u.pathname))return; // 影片直接走網路（需要分段讀取）
 if(req.mode==="navigate"){const app=!/\.html$/.test(u.pathname)||/\/index\.html$/.test(u.pathname),key=app?"index.html":u.pathname;e.respondWith(fetch(req.url,{cache:"no-cache",credentials:"same-origin"}).then(r=>{if(r.ok&&!r.redirected){const cp=r.clone();caches.open(VER).then(c=>c.put(key,cp))}return r}).catch(async()=>(await caches.match(key,{ignoreSearch:true}))||(app&&await caches.match("./"))||(await caches.match("index.html"))));return}
 if(u.origin===location.origin){if(u.pathname.includes("/mp/")){e.respondWith(cacheFirst(req,MP));return}e.respondWith(swr(req,VER));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(swr(req,FONT));return}});
