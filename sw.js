/* أدواتي — service worker */
var V='adawati-v19';
var SHELL=['index.html','style.css','pwa.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png',
  'compress-images.html','images-to-pdf.html','pdf-tools.html','compress-pdf.html','pdf-to-images.html',
  'crop-rotate.html','heic-to-jpg.html','word-to-pdf.html','pdf-to-word.html','resize-images.html','convert-images.html','watermark-images.html','collage-images.html','rotate-pdf.html','word-counter.html','text-case.html','text-lines.html','number-pdf.html','extract-images.html','text-diff.html','text-to-speech.html','excel-to-pdf.html','csv-excel.html','markdown-to-pdf.html','tafqeet.html','arabic-digits.html','arabic-counter.html','hijri-date.html','arabic-cleanup.html','about.html','privacy.html','terms.html','compress-image-mobile.html','pdf-to-word-arabic.html','tafqeet-amount-words.html','pdf-to-images-guide.html','images-to-pdf-guide.html','heic-to-jpg-guide.html','word-to-pdf-arabic.html','compress-pdf-guide.html','compress-image-to-size.html','watermark-image-mobile.html','instagram-image-size.html','png-to-jpg.html','merge-images-one.html','pdf-page-numbers.html','extract-images-pdf.html','rotate-pdf-guide.html','compare-two-texts.html','arabic-text-to-speech.html','arabic-english-numbers.html','hijri-gregorian-guide.html','toolkit.js','404.html'];
var LIBS=['pdf-lib.min.js','pdf.min.js','pdf.worker.min.js','heic2any.min.js','mammoth.browser.min.js','html2canvas.min.js','jspdf.umd.min.js','jszip.min.js','xlsx.full.min.js','marked.min.js'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    var keys=await caches.keys();
    await Promise.all(keys.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));
    await self.clients.claim();
    var c=await caches.open(V);
    Promise.allSettled(LIBS.map(function(u){return c.add(u);}));
  })());
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.origin!==location.origin) return;
  if(req.mode==='navigate'){
    e.respondWith((async function(){
      var c=await caches.open(V);
      try{
        var res=await fetch(req);
        if(res&&res.status===200) c.put(req,res.clone());
        return res;
      }catch(err){
        var hit=await c.match(req,{ignoreSearch:true})||await c.match('index.html');
        if(hit) return hit;
        throw err;
      }
    })());
    return;
  }
  e.respondWith((async function(){
    var c=await caches.open(V);
    var hit=await c.match(req,{ignoreSearch:true});
    if(hit) return hit;
    var res=await fetch(req);
    if(res&&res.status===200&&res.type==='basic') c.put(req,res.clone());
    return res;
  })());
});
