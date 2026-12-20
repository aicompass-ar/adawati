(function(){
  'use strict';

  /* ================= theme ================= */
  var TKEY='adawati-theme', root=document.documentElement;
  function savedTheme(){ try{ return localStorage.getItem(TKEY); }catch(e){ return null; } }
  function systemDark(){ return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
  function isDark(){ var t=root.getAttribute('data-theme'); return t ? t==='dark' : systemDark(); }
  function applyTheme(mode){
    if(mode==='light'||mode==='dark'){ root.setAttribute('data-theme',mode); } else { root.removeAttribute('data-theme'); }
    var dark = mode ? mode==='dark' : systemDark();
    var m=document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', dark ? '#0a1413' : '#0d7d70');
    var sw=document.querySelector('.switch');
    if(sw) sw.setAttribute('aria-checked', dark ? 'true' : 'false');
  }
  applyTheme(savedTheme());
  function toggleTheme(){
    var next = isDark() ? 'light' : 'dark';
    try{ localStorage.setItem(TKEY,next); }catch(e){}
    applyTheme(next);
  }
  if(window.matchMedia){
    var mq=window.matchMedia('(prefers-color-scheme: dark)');
    var onSys=function(){ if(!savedTheme()) applyTheme(null); };
    if(mq.addEventListener) mq.addEventListener('change',onSys); else if(mq.addListener) mq.addListener(onSys);
  }

  /* ================= tool catalog ================= */
  var ICONS={
    'compress-images':'<path d="M3 12h6M15 12h6M9.5 8.5 6 12l3.5 3.5M14.5 8.5 18 12l-3.5 3.5"/>',
    'images-to-pdf':'<rect x="3" y="4" width="11" height="11" rx="2"/><path d="M9 20h9a2 2 0 0 0 2-2v-9"/>',
    'pdf-tools':'<rect x="4" y="3" width="7" height="12" rx="1.6"/><rect x="13" y="9" width="7" height="12" rx="1.6"/>',
    'compress-pdf':'<path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/>',
    'pdf-to-images':'<path d="M6 3h8l4 4v14H6z"/><circle cx="11" cy="13" r="2"/><path d="M8 19l3-3 2 2 2-2 1 1"/>',
    'crop-rotate':'<path d="M6 2v16h16"/><path d="M2 6h16v16"/>',
    'heic-to-jpg':'<rect x="7" y="2" width="10" height="20" rx="2.2"/><path d="M10.5 18.5h3"/>',
    'word-to-pdf':'<path d="M5 3h9l5 5v13H5z"/><path d="M8 13l1.4 5 1.9-3.6 1.9 3.6L15 13"/>',
    'pdf-to-word':'<path d="M5 3h9l5 5v13H5z"/><path d="M14.6 15.4l3.6-3.6 1.5 1.5-3.6 3.6-2 .5z"/>',
    'resize-images':'<rect x="3" y="3" width="13" height="13" rx="2"/><path d="M21 14v7h-7"/><path d="M21 21l-4.5-4.5"/>',
    'convert-images':'<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
    'watermark-images':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10h8M12 10v6"/>',
    'collage-images':'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    'rotate-pdf':'<path d="M6 3h8l4 4v14H6z"/><path d="M9.5 13.6a3 3 0 1 1 4.1 2.6"/><path d="M13.4 14.8l.5 2-2 .4"/>',
    'word-counter':'<path d="M4 6h16M4 11h11M4 16h14M4 21h8"/>',
    'text-case':'<path d="M3 18l3.6-10L10.2 18M4.4 14.4h4.4"/><circle cx="16.2" cy="13.4" r="2.9"/><path d="M19.1 10.5V16"/>',
    'text-lines':'<path d="M4 6h10M4 10h16M4 14h12M4 18h7"/><path d="M16 15l3 3-3 3"/>',
    'number-pdf':'<path d="M6 3h8l4 4v14H6z"/><path d="M10 12h2v6"/><path d="M10 18h4"/>',
    'extract-images':'<path d="M6 3h8l4 4v14H6z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M9 18l2-2 1.5 1.5L14 16l1 1"/>',
    'text-diff':'<path d="M9 4v16M15 4v16"/><path d="M3 9l3-3 3 3M21 15l-3 3-3-3"/>',
    'text-to-speech':'<path d="M4 10v4h3l4 3V7L7 10z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 7a7 7 0 0 1 0 10"/>',
    'excel-to-pdf':'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>',
    'csv-excel':'<path d="M4 7h9M4 12h13M4 17h7"/><path d="M17 5l3 3-3 3"/>',
    'markdown-to-pdf':'<path d="M4 6v8M4 6l3 4 3-4v8"/><path d="M15 10v6M12 13l3 3 3-3"/>',
    'tafqeet':'<path d="M5 6h14M5 11h9M5 16h6"/><circle cx="17.5" cy="16" r="2.5"/>',
    'arabic-digits':'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 10v4M12 10v4M16 10v4"/>',
    'arabic-counter':'<path d="M4 7h9M4 12h13M4 17h7"/><circle cx="18" cy="17" r="2.5"/>',
    'hijri-date':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    'arabic-cleanup':'<path d="M4 20l7-7"/><path d="M9 5l1.5 3L14 9.5 10.5 11 9 14l-1.5-3L4 9.5 7.5 8z"/>'
  };
  var CATS={images:'صور',pdf:'PDF',convert:'تحويل صيغ',text:'نصوص',ar:'عربي'};
  var TOOLS=[
    {id:'compress-images',href:'compress-images.html',ar:'ضغط الصور',en:'Compress Images',cat:'images',kw:'compress image images jpeg jpg png webp حجم تصغير ضغط صورة صور'},
    {id:'images-to-pdf',href:'images-to-pdf.html',ar:'تحويل الصور إلى PDF',en:'Images to PDF',cat:'pdf',kw:'images to pdf jpg png صور pdf تحويل جمع دمج ملف'},
    {id:'pdf-tools',href:'pdf-tools.html',ar:'دمج وتقسيم PDF',en:'Merge & Split PDF',cat:'pdf',kw:'merge split pdf دمج تقسيم استخراج صفحات ملفات'},
    {id:'compress-pdf',href:'compress-pdf.html',ar:'ضغط ملفات PDF',en:'Compress PDF',cat:'pdf',kw:'compress pdf ضغط تصغير ملفات pdf حجم'},
    {id:'pdf-to-images',href:'pdf-to-images.html',ar:'تحويل PDF إلى صور',en:'PDF to Images',cat:'convert',kw:'pdf to images jpg png تحويل pdf صور استخراج صفحات'},
    {id:'crop-rotate',href:'crop-rotate.html',ar:'قص وتدوير الصور',en:'Crop & Rotate',cat:'images',kw:'crop rotate flip قص تدوير قلب لف صورة صور اقتصاص'},
    {id:'heic-to-jpg',href:'heic-to-jpg.html',ar:'تحويل HEIC إلى JPG',en:'HEIC to JPG',cat:'convert',kw:'heic heif jpg iphone آيفون صور تحويل صيغة'},
    {id:'word-to-pdf',href:'word-to-pdf.html',ar:'تحويل Word إلى PDF',en:'Word to PDF',cat:'convert',kw:'word docx pdf تحويل وورد مستند ملف'},
    {id:'pdf-to-word',href:'pdf-to-word.html',ar:'تحويل PDF إلى Word',en:'PDF to Word',cat:'convert',kw:'pdf word docx تحويل استخراج نص مستند تعديل'},
    {id:'resize-images',href:'resize-images.html',ar:'تغيير مقاس الصور',en:'Resize Images',cat:'images',kw:'resize image مقاس ابعاد تصغير تكبير صورة'},
    {id:'convert-images',href:'convert-images.html',ar:'تحويل صيغة الصور',en:'Image Converter',cat:'convert',kw:'convert image jpg png webp تحويل صيغة صور'},
    {id:'watermark-images',href:'watermark-images.html',ar:'علامة مائية على الصور',en:'Watermark Images',cat:'images',kw:'watermark علامة مائية حقوق اسم صورة'},
    {id:'collage-images',href:'collage-images.html',ar:'دمج الصور في صورة واحدة',en:'Collage',cat:'images',kw:'collage merge دمج صور كولاج صورة واحدة'},
    {id:'rotate-pdf',href:'rotate-pdf.html',ar:'تدوير صفحات PDF',en:'Rotate PDF',cat:'pdf',kw:'rotate pdf تدوير صفحات قلب pdf'},
    {id:'word-counter',href:'word-counter.html',ar:'عدّاد الكلمات والحروف',en:'Word Counter',cat:'text',kw:'word count عد كلمات حروف اسطر جمل نص'},
    {id:'text-case',href:'text-case.html',ar:'حالة النص',en:'Text Case',cat:'text',kw:'case upper lower title حالة نص كبير صغير'},
    {id:'text-lines',href:'text-lines.html',ar:'ترتيب وإزالة تكرار الأسطر',en:'Sort & Dedupe Lines',cat:'text',kw:'sort lines unique ترتيب تكرار اسطر قائمة'},
    {id:'number-pdf',href:'number-pdf.html',ar:'ترقيم صفحات PDF ورأس وتذييل',en:'Page Numbers & Header',cat:'pdf',kw:'number pages header footer ترقيم صفحات راس تذييل pdf'},
    {id:'extract-images',href:'extract-images.html',ar:'استخراج الصور من PDF',en:'Extract Images',cat:'pdf',kw:'extract images pdf استخراج صور pdf'},
    {id:'text-diff',href:'text-diff.html',ar:'مقارنة نصين',en:'Text Diff',cat:'text',kw:'diff compare مقارنة نصين فروق'},
    {id:'text-to-speech',href:'text-to-speech.html',ar:'النص إلى صوت',en:'Text to Speech',cat:'text',kw:'tts speech voice صوت نطق قراءة'},
    {id:'excel-to-pdf',href:'excel-to-pdf.html',ar:'تحويل Excel و CSV إلى PDF',en:'Excel to PDF',cat:'convert',kw:'excel xlsx csv pdf تحويل جدول'},
    {id:'csv-excel',href:'csv-excel.html',ar:'تحويل CSV إلى Excel والعكس',en:'CSV to Excel',cat:'convert',kw:'csv xlsx excel تحويل جدول'},
    {id:'markdown-to-pdf',href:'markdown-to-pdf.html',ar:'تحويل Markdown إلى PDF',en:'Markdown to PDF',cat:'convert',kw:'markdown html pdf تحويل مستند'},
    {id:'tafqeet',href:'tafqeet.html',ar:'تفقيط المبالغ بالحروف',en:'Amount in Words',cat:'ar',kw:'tafqeet tafqit تفقيط مبلغ بالحروف شيك فاتورة جنيه قرش ريال درهم دولار كتابة المبلغ'},
    {id:'arabic-digits',href:'arabic-digits.html',ar:'تحويل الأرقام',en:'Arabic Digits',cat:'ar',kw:'ارقام عربية هندية فارسية تحويل digits numbers ١٢٣ ۱۲۳ 123'},
    {id:'arabic-counter',href:'arabic-counter.html',ar:'عدّاد الحروف والكلمات العربي',en:'Arabic Counter',cat:'ar',kw:'عد كلمات حروف عربي اسطر كلمات فريدة counter arabic'},
    {id:'hijri-date',href:'hijri-date.html',ar:'تحويل التاريخ هجري وميلادي',en:'Hijri Date',cat:'ar',kw:'تاريخ هجري ميلادي تحويل hijri gregorian date تقويم'},
    {id:'arabic-cleanup',href:'arabic-cleanup.html',ar:'تنظيف النص العربي',en:'Arabic Cleanup',cat:'ar',kw:'تنظيف نص تشكيل تطويل همزات مسافات عربي clean arabic'}
  ];
  function toolById(id){ for(var i=0;i<TOOLS.length;i++) if(TOOLS[i].id===id) return TOOLS[i]; return null; }
  function currentTool(){
    var f=(location.pathname.split('/').pop()||'index.html');
    for(var i=0;i<TOOLS.length;i++) if(TOOLS[i].href===f) return TOOLS[i];
    return null;
  }
  function iconSvg(id){ return '<svg viewBox="0 0 24 24">'+(ICONS[id]||'')+'</svg>'; }

  /* ================= text helpers ================= */
  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
      .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
      .replace(/\s+/g,' ').trim();
  }
  function fmtBytes(n){
    if(n==null||isNaN(n)) return '—';
    if(n<1024) return n+' بايت';
    if(n<1024*1024) return (n/1024).toFixed(n<10240?1:0)+' ك.ب';
    return (n/1048576).toFixed(1)+' م.ب';
  }
  function fmtTime(ts){
    try{
      var d=new Date(ts), now=new Date(), diff=(now-d)/1000;
      if(diff<60) return 'الآن';
      if(diff<3600) return 'من '+Math.round(diff/60)+' دقيقة';
      if(diff<86400 && d.getDate()===now.getDate()) return 'اليوم '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
      return d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})+' · '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
    }catch(e){ return ''; }
  }

  /* ================= usage counter (local only) ================= */
  function readUsage(){ try{ return JSON.parse(localStorage.getItem('adawati-usage')||'{}')||{}; }catch(e){ return {}; } }
  function bumpUsage(id){
    try{ var u=readUsage(); u[id]=(u[id]||0)+1; localStorage.setItem('adawati-usage',JSON.stringify(u)); }catch(e){}
  }

  /* ================= history (IndexedDB, local only) ================= */
  var DB=null;
  function openDB(){
    return new Promise(function(res){
      if(!window.indexedDB) return res(null);
      if(DB) return res(DB);
      var r;
      try{ r=indexedDB.open('adawati',2); }catch(e){ return res(null); }
      r.onupgradeneeded=function(){ var db=r.result; if(!db.objectStoreNames.contains('history')) db.createObjectStore('history',{keyPath:'id'}); };
      r.onsuccess=function(){ DB=r.result; res(DB); };
      r.onerror=function(){ res(null); };
    });
  }
  function histAll(){
    return openDB().then(function(db){
      if(!db) return [];
      return new Promise(function(res){
        try{
          var q=db.transaction('history','readonly').objectStore('history').getAll();
          q.onsuccess=function(){ res((q.result||[]).sort(function(a,b){ return b.ts-a.ts; })); };
          q.onerror=function(){ res([]); };
        }catch(e){ res([]); }
      });
    });
  }
  function histAdd(entry){
    return openDB().then(function(db){
      if(!db) return;
      return new Promise(function(res){
        try{
          var tx=db.transaction('history','readwrite'), st=tx.objectStore('history');
          st.put(entry);
          tx.oncomplete=function(){ res(); };
          tx.onerror=function(){ res(); };
        }catch(e){ res(); }
      });
    }).then(pruneHistory);
  }
  function histGet(id){
    return openDB().then(function(db){
      if(!db) return null;
      return new Promise(function(res){
        try{
          var q=db.transaction('history','readonly').objectStore('history').get(id);
          q.onsuccess=function(){ res(q.result||null); };
          q.onerror=function(){ res(null); };
        }catch(e){ res(null); }
      });
    });
  }
  function histClear(){
    return openDB().then(function(db){
      if(!db) return;
      return new Promise(function(res){
        try{
          var tx=db.transaction('history','readwrite');
          tx.objectStore('history').clear();
          tx.oncomplete=function(){ res(); };
          tx.onerror=function(){ res(); };
        }catch(e){ res(); }
      });
    });
  }
  function pruneHistory(){
    return histAll().then(function(items){
      var keep=items.slice(0,20), drop=items.slice(20), total=0, db;
      keep.forEach(function(it){ total+= (it.files||[]).reduce(function(a,f){ return a+(f.blob?f.blob.size:0); },0); });
      return openDB().then(function(d){
        db=d; if(!db) return;
        if(total>40*1024*1024){
          for(var i=keep.length-1;i>=0 && total>40*1024*1024;i--){
            total-=(keep[i].files||[]).reduce(function(a,f){ return a+(f.blob?f.blob.size:0); },0);
            drop.push(keep.pop());
          }
        }
        if(!drop.length) return;
        try{
          var tx=db.transaction('history','readwrite'), st=tx.objectStore('history');
          drop.forEach(function(it){ st.delete(it.id); });
        }catch(e){}
      });
    });
  }

  /* ================= capture tool activity ================= */
  var lastInputs=[], blobSizes={}, blobMap={};
  var nativeCreate=URL.createObjectURL ? URL.createObjectURL.bind(URL) : null;
  if(nativeCreate){
    URL.createObjectURL=function(b){
      var u=nativeCreate(b);
      try{ if(b && typeof b.size==='number'){ blobSizes[u]=b.size; blobMap[u]=b; } }catch(e){}
      return u;
    };
  }
  document.addEventListener('change',function(e){
    var t=e.target;
    if(t && t.type==='file'){
      lastInputs=Array.prototype.slice.call(t.files||[]);
    }
  },true);

  function logDownload(a){
    var tool=currentTool(); if(!tool) return;
    var href=a.getAttribute('href')||'';
    var after=(href in blobSizes) ? blobSizes[href] : null;
    var dlName=a.getAttribute('download')||'';
    var base=dlName.replace(/\.[^.]+$/,'').toLowerCase();
    var match=null;
    lastInputs.forEach(function(f){ if(match) return; if((f.name.replace(/\.[^.]+$/,'')||'').toLowerCase()===base) match=f; });
    var before = match ? (match.size||0) : lastInputs.reduce(function(s,f){ return s+(f.size||0); },0);
    var name=a.getAttribute('download') || (lastInputs[0] && lastInputs[0].name) || 'ملف';
    var files=[], total=0;
    lastInputs.forEach(function(f){
      total+=f.size||0;
      files.push({name:f.name,type:f.type,blob:f});
    });
    if(total>10*1024*1024) files=[]; /* too big to keep for reuse */
    var entry={
      id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
      tool:tool.id, name:name, before:before||null, after:after, ts:Date.now(),
      files:files, hasFiles:files.length>0
    };
    histAdd(entry).then(function(){ renderHistory(); });
    bumpUsage(tool.id);
  }
  document.addEventListener('click',function(e){
    var a=e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if(a) logDownload(a);
  },true);

  /* every tool already wires its own drop zone; we only add the hint text */
  function addDropHints(){
    Array.prototype.forEach.call(document.querySelectorAll('.drop'),function(zone){
      if(zone.querySelector('input[type=file]')===null) return;
      if(zone.querySelector('.drag-hint')) return;
      var sp=document.createElement('span');
      sp.className='drag-hint';
      sp.textContent='أو اسحب الملف وأفلته هنا';
      zone.appendChild(sp);
    });
  }

  function injectFiles(files){
    var input=document.querySelector('input[type=file]');
    if(!input||!files||!files.length) return false;
    try{
      var t=new DataTransfer();
      files.forEach(function(f){ t.items.add(f.blob||f); });
      input.files=t.files;
      lastInputs=Array.prototype.slice.call(t.files);
      input.dispatchEvent(new Event('change',{bubbles:true}));
      var zone=input.closest('.drop')||input;
      if(zone.scrollIntoView) zone.scrollIntoView({behavior:'smooth',block:'center'});
      return true;
    }catch(e){ return false; }
  }
  /* ================= progress bar ================= */
  var progEl=null, progBar=null, progText=null, progDone=null;
  function buildProgress(){
    if(progEl||!document.body) return;
    progEl=document.createElement('div');
    progEl.className='progress-wrap';
    progEl.hidden=true;
    progEl.innerHTML='<div class="progress-bar"><span></span></div><div class="progress-text"></div>';
    (document.documentElement||document.body).appendChild(progEl);
    progBar=progEl.querySelector('.progress-bar span');
    progText=progEl.querySelector('.progress-text');
  }
  function showProgress(text){
    buildProgress(); if(!progEl) return;
    clearTimeout(progDone);
    progEl.hidden=false;
    progEl.classList.remove('done');
    progText.textContent=text||'بيتم التحضير…';
  }
  function setProgress(p,text){
    buildProgress(); if(!progEl) return;
    progEl.hidden=false; progEl.classList.remove('done');
    if(text) progText.textContent=text;
    if(typeof p==='number'){
      progEl.classList.add('det');
      progBar.style.width=Math.max(4,Math.min(100,Math.round(p*100)))+'%';
    }
  }
  function hideProgress(){
    if(!progEl||progEl.hidden) return;
    progEl.classList.add('done');
    clearTimeout(progDone);
    progDone=setTimeout(function(){
      if(!progEl) return;
      progEl.hidden=true;
      progEl.classList.remove('done','det');
      progBar.style.width='';
    },340);
  }
  window.AdawatiProgress={show:showProgress,set:setProgress,hide:hideProgress};

  function watchProgress(){
    if(!currentTool()) return;
    var pending=null;
    function start(text){
      clearTimeout(pending);
      pending=setTimeout(function(){
        // متعرضش الشريط لو النتيجة ظهرت خلاص
        if(document.querySelector('a[download],.summary:not([hidden]),.result:not([hidden]),.err:not([hidden])')) return;
        showProgress(text);
      },350);
    }
    document.addEventListener('change',function(e){
      var t=e.target;
      if(!t||t.type!=='file') return;
      if(document.querySelector('#go, #goM, #goS')) return;
      start('بيتم تجهيز الملف…');
    },true);
    document.addEventListener('click',function(e){
      var b=e.target&&e.target.closest?e.target.closest('.panel button.btn, .panel button'):null;
      if(b&&!b.disabled) start('بيتم المعالجة…');
    },true);
    var obs=new MutationObserver(function(){
      if(document.querySelector('a[download]')||document.querySelector('.summary:not([hidden])')||document.querySelector('.result:not([hidden])')||document.querySelector('.err:not([hidden])')) hideProgress();
    });
    obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
  }

  /* ================= UI ================= */
  var LOGO='<span class="logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round"><path d="M4 7.5h9M18.5 7.5H20M4 16.5h4M13 16.5h7"/><circle cx="15.5" cy="7.5" r="2.3"/><circle cx="10.5" cy="16.5" r="2.3"/></svg></span>';
  var ICON_MENU='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var ICON_SEARCH='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  var ICON_MOON='<svg class="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>';
  var ICON_SUN='<svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
  var ICON_X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function currentFile(){ return location.pathname.split('/').pop()||'index.html'; }

  function buildDrawer(){
    if(document.getElementById('drawer')) return;
    var here=currentFile();
    var links=TOOLS.map(function(t){
      var cur = t.href===here ? ' aria-current="page"' : '';
      return '<a href="'+t.href+'"'+cur+'><span class="di">'+iconSvg(t.id)+'</span><span class="dt">'+t.ar+'<small>'+t.en+'</small></span></a>';
    }).join('');

    var scrim=document.createElement('div');
    scrim.className='scrim';

    var dr=document.createElement('aside');
    dr.className='drawer';
    dr.id='drawer';
    dr.setAttribute('aria-label','كل الأدوات');
    dr.setAttribute('aria-hidden','true');
    dr.innerHTML=
      '<div class="drawer-head">'+
        '<span class="brand">'+LOGO+' أدواتي</span>'+
        '<button type="button" class="iconbtn drawer-close" aria-label="إغلاق القائمة">'+ICON_X+'</button>'+
      '</div>'+
      '<div class="search-wrap">'+
        '<span class="si" aria-hidden="true">'+ICON_SEARCH+'</span>'+
        '<input type="search" class="search-input" id="toolSearch" placeholder="ابحث عن أداة… (عربي أو إنجليزي)" aria-label="بحث عن أداة" autocomplete="off">'+
      '</div>'+
      '<div class="search-results" id="searchResults" hidden></div>'+
      '<nav class="drawer-nav">'+links+'</nav>'+
      '<div class="drawer-foot"><span>الوضع الليلي</span>'+
        '<button type="button" class="switch" role="switch" aria-checked="false" aria-label="الوضع الليلي"></button>'+
      '</div>';

    document.body.appendChild(scrim);
    document.body.appendChild(dr);
    dr.querySelector('.drawer-close').addEventListener('click',closeDrawer);
    scrim.addEventListener('click',closeDrawer);
    dr.querySelector('.switch').addEventListener('click',toggleTheme);
    Array.prototype.forEach.call(dr.querySelectorAll('.drawer-nav a'),function(a){ a.addEventListener('click',closeDrawer); });

    var input=dr.querySelector('.search-input');
    input.addEventListener('input',function(){ renderSearch(input.value); });
    input.addEventListener('keydown',function(e){
      if(e.key==='Enter'){
        var first=dr.querySelector('.search-results a');
        if(first) first.click();
      }
      if(e.key==='Escape'){ input.value=''; renderSearch(''); }
    });
    applyTheme(savedTheme());
  }

  function renderSearch(q){
    var box=document.getElementById('searchResults');
    var nav=document.querySelector('.drawer-nav');
    if(!box||!nav) return;
    if(!q || !q.trim()){
      box.hidden=true; box.innerHTML=''; nav.hidden=false; return;
    }
    var nq=norm(q);
    var hits=TOOLS.filter(function(t){
      return norm(t.ar+' '+t.en+' '+t.kw).indexOf(nq)>=0;
    });
    nav.hidden=true; box.hidden=false;
    if(!hits.length){ box.innerHTML='<p class="nores">مفيش أداة بالاسم ده</p>'; return; }
    box.innerHTML=hits.map(function(t){
      return '<a href="'+t.href+'"><span class="di">'+iconSvg(t.id)+'</span><span class="dt">'+t.ar+'<small>'+t.en+'</small></span></a>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('a'),function(a){ a.addEventListener('click',closeDrawer); });
  }

  function openDrawer(){
    buildDrawer();
    document.body.classList.add('drawer-open');
    var dr=document.getElementById('drawer');
    if(dr) dr.setAttribute('aria-hidden','false');
    var mb=document.querySelector('.menu-btn');
    if(mb) mb.setAttribute('aria-expanded','true');
  }
  function closeDrawer(){
    document.body.classList.remove('drawer-open');
    var dr=document.getElementById('drawer');
    if(dr) dr.setAttribute('aria-hidden','true');
    var mb=document.querySelector('.menu-btn');
    if(mb) mb.setAttribute('aria-expanded','false');
  }
  function openSearch(){
    openDrawer();
    var input=document.getElementById('toolSearch');
    if(input){ setTimeout(function(){ input.focus(); },220); }
  }

  function buildHeaderControls(){
    var hd=document.querySelector('.hd');
    if(!hd||hd.querySelector('.menu-btn')) return;

    var mb=document.createElement('button');
    mb.type='button';
    mb.className='iconbtn menu-btn';
    mb.setAttribute('aria-label','كل الأدوات');
    mb.setAttribute('aria-expanded','false');
    mb.setAttribute('aria-controls','drawer');
    mb.innerHTML=ICON_MENU;
    mb.addEventListener('click',openDrawer);

    var sb=document.createElement('button');
    sb.type='button';
    sb.className='iconbtn search-btn';
    sb.setAttribute('aria-label','بحث عن أداة');
    sb.innerHTML=ICON_SEARCH;
    sb.addEventListener('click',openSearch);

    var tb=document.createElement('button');
    tb.type='button';
    tb.className='iconbtn theme-btn';
    tb.setAttribute('aria-label','تبديل الوضع الليلي');
    tb.innerHTML=ICON_MOON+ICON_SUN;
    tb.addEventListener('click',toggleTheme);

    hd.appendChild(mb);
    hd.appendChild(sb);
    hd.appendChild(tb);
  }

  function toolPageIcon(){
    var t=currentTool(); if(!t) return;
    var hero=document.querySelector('.hero'); if(!hero||hero.querySelector('.tool-ico')) return;
    var span=document.createElement('span');
    span.className='tool-ico';
    span.setAttribute('aria-hidden','true');
    span.innerHTML=iconSvg(t.id);
    hero.insertBefore(span,hero.firstChild);
  }

  /* ---- home page: most used + history ---- */
  function cardHtml(t,extra){
    return '<div class="card"><div class="ico">'+iconSvg(t.id)+'</div><h2>'+t.ar+'</h2>'+
      '<p>'+(extra||'')+'</p><a class="go" href="'+t.href+'">افتح الأداة ←</a></div>';
  }

  function buildTopUsed(){
    if(currentTool()) return;
    var anchor=document.querySelector('.cat')||document.querySelector('.grid');
    if(!anchor||document.getElementById('topUsed')) return;
    var usage=readUsage();
    var used=TOOLS.filter(function(t){ return (usage[t.id]||0)>0; })
      .sort(function(a,b){ return (usage[b.id]||0)-(usage[a.id]||0); }).slice(0,3);
    if(!used.length) return;
    var sec=document.createElement('section');
    sec.className='cat top-used';
    sec.id='topUsed';
    sec.innerHTML='<h2 class="cat-title">الأكثر استخدامًا عندك</h2><div class="grid">'+
      used.map(function(t){
        var n=usage[t.id]||0;
        return '<div class="card"><div class="ico">'+iconSvg(t.id)+'</div><h2>'+t.ar+'</h2>'+
          '<p>استخدمتها '+n+(n===1?' مرة':' مرات')+' على الجهاز ده.</p><a class="go" href="'+t.href+'">افتح الأداة ←</a></div>';
      }).join('')+'</div>';
    anchor.parentNode.insertBefore(sec,anchor);
  }

  function buildHistorySection(){
    if(currentTool()||document.getElementById('historySection')) return;
    if(!document.querySelector('.cat')) return;   // الصفحات التعريفية ملهاش سجل عمليات
    var article=document.querySelector('article.prose');
    if(!article) return;
    var sec=document.createElement('section');
    sec.className='cat hist';
    sec.id='historySection';
    sec.innerHTML='<h2 class="cat-title">آخر العمليات</h2>'+
      '<div class="hist-box"><div id="histList" class="hist-list"></div>'+
      '<div class="hist-foot"><span class="hint">محفوظ على جهازك بس — مفيش أي حاجة بتترفع.</span>'+
      '<button type="button" class="btn small secondary" id="histClear">امسح السجل</button></div></div>';
    article.parentNode.insertBefore(sec,article);
    var clr=sec.querySelector('#histClear');
    clr.addEventListener('click',function(){
      histClear().then(function(){ renderHistory(); });
    });
  }

  function renderHistory(){
    var box=document.getElementById('histList');
    if(!box) return;
    histAll().then(function(items){
      if(!items.length){
        box.innerHTML='<p class="hint">لسه مفيش عمليات. أول ما تستخدم أي أداة، هتلاقي آخر شغل هنا.</p>';
        return;
      }
      box.innerHTML=items.slice(0,10).map(function(it){
        var t=toolById(it.tool)||{ar:'أداة',id:''};
        var sizes=[];
        if(it.before) sizes.push('قبل '+fmtBytes(it.before));
        if(it.after) sizes.push('بعد '+fmtBytes(it.after));
        var meta=t.ar+(sizes.length?' · '+sizes.join(' · '):'')+' · '+fmtTime(it.ts);
        return '<div class="hist-row">'+
          '<span class="hi">'+iconSvg(t.id)+'</span>'+
          '<div class="hb"><b>'+escapeHtml(it.name)+'</b><small>'+meta+'</small></div>'+
          '<button type="button" class="btn small reuse" data-id="'+it.id+'"'+(it.hasFiles?'':' disabled')+'>'+(it.hasFiles?'استخدمه تاني':'الملف مش محفوظ')+'</button>'+
        '</div>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('.reuse'),function(b){
        b.addEventListener('click',function(){ reuseEntry(b.getAttribute('data-id')); });
      });
    });
  }

  function escapeHtml(s){
    return String(s||'').replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; });
  }

  function reuseEntry(id){
    histGet(id).then(function(it){
      if(!it) return;
      var tool=currentTool();
      if(!tool||it.tool!==tool.id){
        var t=toolById(it.tool);
        if(t){ location.href=t.href+'#reuse='+id; }
        return;
      }
      injectFiles(it.files||[]);
    });
  }

  function handleReuseHash(){
    var m=/^#reuse=([^&]+)$/.exec(location.hash||'');
    if(!m) return;
    var id=decodeURIComponent(m[1]);
    histGet(id).then(function(it){
      if(!it) return;
      var tool=currentTool();
      if(!tool||it.tool!==tool.id){
        var t=toolById(it.tool);
        if(t) location.replace(t.href+'#reuse='+id);
        return;
      }
      var tries=0;
      var iv=setInterval(function(){
        tries++;
        if(injectFiles(it.files||[])||tries>25){
          clearInterval(iv);
          try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){}
        }
      },160);
    });
  }


  var HKEY='adawati-search-history';
  function readHistory(){
    try{ var a=JSON.parse(localStorage.getItem(HKEY)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; }
  }
  function pushHistory(q){
    q=String(q||'').trim();
    if(q.length<2) return;
    var a=readHistory().filter(function(x){ return x!==q; });
    a.unshift(q);
    try{ localStorage.setItem(HKEY,JSON.stringify(a.slice(0,6))); }catch(e){}
  }
  function clearHistory(){ try{ localStorage.removeItem(HKEY); }catch(e){} }

  function wireHeroSearch(){
    var inp=document.getElementById('heroSearch');
    if(!inp) return;
    var panel=document.getElementById('hsPanel');
    var clearBtn=document.getElementById('hsClear');
    var field=inp.closest('.hs-field')||inp;
    var active=false;

    function byHref(href){ for(var i=0;i<TOOLS.length;i++) if(TOOLS[i].href===href) return TOOLS[i]; return null; }

    function filterCards(q){
      var nq=norm(q);
      Array.prototype.forEach.call(document.querySelectorAll('.cat .card'),function(c){
        var a=c.querySelector('a.go'), t=a?byHref(a.getAttribute('href')):null;
        var hay=t?norm(t.ar+' '+t.en+' '+t.kw):norm(c.textContent);
        c.hidden=!!nq && hay.indexOf(nq)<0;
      });
      Array.prototype.forEach.call(document.querySelectorAll('.cat'),function(sec){
        if(!sec.querySelector('.card')) return;
        var any=Array.prototype.some.call(sec.querySelectorAll('.card'),function(c){ return !c.hidden; });
        sec.hidden=!any;
      });
    }

    function item(t){
      return '<a class="hs-item" role="option" href="'+t.href+'"><span class="di">'+iconSvg(t.id)+'</span>'+
        '<span class="dt">'+t.ar+'<small>'+t.en+'</small></span></a>';
    }

    function showPanel(html){
      if(!html){ panel.hidden=true; panel.innerHTML=''; return; }
      panel.innerHTML=html; panel.hidden=false;
      Array.prototype.forEach.call(panel.querySelectorAll('.hs-item'),function(a){
        a.addEventListener('click',function(){ pushHistory(inp.value); });
      });
      var clr=panel.querySelector('.hs-hist-clear');
      if(clr) clr.addEventListener('click',function(e){ e.preventDefault(); clearHistory(); render(); inp.focus(); });
    }

    function render(){
      var q=inp.value.trim();
      clearBtn.hidden = !q;
      if(!q){
        var hist=readHistory();
        if(!active||!hist.length){ showPanel(''); filterCards(''); return; }
        showPanel('<div class="hs-hist-head"><span>بحثت عنه قبل كده</span><button type="button" class="hs-hist-clear">امسح</button></div>'+
          hist.map(function(h){ return '<button type="button" class="hs-chip" data-q="'+escapeHtml(h)+'">'+escapeHtml(h)+'</button>'; }).join(''));
        Array.prototype.forEach.call(panel.querySelectorAll('.hs-chip'),function(b){
          b.addEventListener('click',function(){ inp.value=b.getAttribute('data-q'); render(); inp.focus(); });
        });
        filterCards('');
        return;
      }
      var nq=norm(q);
      var hits=TOOLS.filter(function(t){ return norm(t.ar+' '+t.en+' '+t.kw).indexOf(nq)>=0; }).slice(0,6);
      if(!hits.length){
        showPanel('<div class="hs-empty"><b>مفيش أداة بالاسم ده</b><span>جرّب: ضغط · PDF · Word · قص · نص</span></div>');
        filterCards('');   // keep the full grid visible instead of an empty page
        return;
      }else{
        showPanel(hits.map(item).join(''));
      }
      filterCards(q);
    }

    inp.addEventListener('input',function(){ active=true; render(); });
    inp.addEventListener('focus',function(){ active=true; render(); });
    inp.addEventListener('keydown',function(e){
      if(e.key==='Enter'){
        var first=panel.querySelector('.hs-item');
        if(first){ pushHistory(inp.value); first.click(); }
        else if(inp.value.trim()){ pushHistory(inp.value); }
      }
      if(e.key==='Escape'){ panel.hidden=true; inp.blur(); }
    });
    clearBtn.addEventListener('click',function(){ inp.value=''; render(); inp.focus(); });
    document.addEventListener('click',function(e){
      if(!panel.hidden && !panel.contains(e.target) && !field.contains(e.target)){ panel.hidden=true; active=false; }
    });
    render();
  }

  function addSiteLinks(){
    var pages=[['about.html','من نحن'],['privacy.html','سياسة الخصوصية'],['terms.html','شروط الاستخدام']];
    var fl=document.querySelector('footer .fl');
    if(fl){
      pages.forEach(function(p){
        if(!fl.querySelector('a[href="'+p[0]+'"]')){
          var a=document.createElement('a'); a.href=p[0]; a.textContent=p[1]; fl.appendChild(a);
        }
      });
    }
    var ft=document.querySelector('footer');
    if(ft&&!ft.querySelector('.fsites')){
      var box=document.createElement('div');
      box.className='fl fsites';
      var sites=[['https://aicompass-ar.github.io/','AI Compass'],
                 ['https://aicompass-ar.github.io/athan/athan.apk','تطبيق المؤذن'],
                 ['https://aicompass-ar.github.io/live/onvia-live-3.2.apk','ONVIA للبث المباشر']];
      var lbl=document.createElement('span'); lbl.className='fsl'; lbl.textContent='مواقعنا التانية:';
      box.appendChild(lbl);
      sites.forEach(function(s){
        var a=document.createElement('a'); a.href=s[0]; a.textContent=s[1];
        a.target='_blank'; a.rel='noopener';
        box.appendChild(a);
      });
      if(fl) fl.parentNode.insertBefore(box,fl.nextSibling); else ft.appendChild(box);
    }
    var dr=document.getElementById('drawer');
    if(dr&&!dr.querySelector('.drawer-pages')){
      var nav=document.createElement('nav');
      nav.className='drawer-nav drawer-pages';
      nav.setAttribute('aria-label','صفحات الموقع');
      nav.innerHTML=pages.map(function(p){ return '<a href="'+p[0]+'"><span class="dt">'+p[1]+'</span></a>'; }).join('');
      var foot=dr.querySelector('.drawer-foot');
      if(foot) dr.insertBefore(nav,foot); else dr.appendChild(nav);
    }
  }

  /* ================= المفضلة وآخر استخدام والمشاركة ================= */
  function toolByHref(href){ for(var i=0;i<TOOLS.length;i++) if(TOOLS[i].href===href) return TOOLS[i]; return null; }
  function favAll(){ try{ return JSON.parse(localStorage.getItem('adawati-favs')||'[]'); }catch(e){ return []; } }
  function favSave(a){ try{ localStorage.setItem('adawati-favs',JSON.stringify(a.slice(0,60))); }catch(e){} }
  function favHas(id){ return favAll().indexOf(id)>=0; }
  function favToggle(id){ var a=favAll(),i=a.indexOf(id); if(i>=0) a.splice(i,1); else a.unshift(id); favSave(a); return i<0; }

  function recentAll(){ try{ return JSON.parse(localStorage.getItem('adawati-recent')||'[]'); }catch(e){ return []; } }
  function recentPush(id){
    var a=recentAll().filter(function(x){ return x!==id; });
    a.unshift(id);
    try{ localStorage.setItem('adawati-recent',JSON.stringify(a.slice(0,12))); }catch(e){}
  }

  function miniCard(t){
    return '<a class="mini" href="'+t.href+'"><span class="di">'+iconSvg(t.id)+'</span><span class="dt">'+t.ar+'<small>'+t.en+'</small></span></a>';
  }
  function firstRealCat(){ return document.querySelector('.cat:not(#favSection):not(#recentSection)'); }
  function buildFavSection(){
    var anchor=firstRealCat(); if(!anchor) return;
    var sec=document.getElementById('favSection');
    var favs=favAll().map(toolById).filter(Boolean);
    if(!favs.length){ if(sec) sec.remove(); return; }
    if(!sec){
      sec=document.createElement('section');
      sec.className='cat fav-sec'; sec.id='favSection';
      sec.innerHTML='<h2 class="cat-title">المفضلة</h2><div class="mini-grid"></div>';
      var rec=document.getElementById('recentSection');
      anchor.parentNode.insertBefore(sec,rec||anchor);
    }
    sec.querySelector('.mini-grid').innerHTML=favs.map(miniCard).join('');
  }
  function buildRecentSection(){
    var anchor=firstRealCat(); if(!anchor) return;
    Promise.resolve().then(function(){
      var list=recentAll().map(toolById).filter(Boolean).slice(0,6);
      var sec=document.getElementById('recentSection');
      if(!list.length){ if(sec) sec.remove(); return; }
      if(!sec){
        sec=document.createElement('section');
        sec.className='cat recent-sec'; sec.id='recentSection';
        sec.innerHTML='<h2 class="cat-title">آخر استخدام</h2><div class="mini-grid"></div>';
        anchor.parentNode.insertBefore(sec,anchor);
      }
      sec.querySelector('.mini-grid').innerHTML=list.map(miniCard).join('');
    });
  }
  function wireCardStars(){
    Array.prototype.forEach.call(document.querySelectorAll('.cat .card'),function(card){
      if(card.querySelector('.star')) return;
      var a=card.querySelector('a.go'); if(!a) return;
      var t=toolByHref(a.getAttribute('href')); if(!t) return;
      var b=document.createElement('button');
      b.type='button'; b.className='star';
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>';
      function paint(){
        var on=favHas(t.id);
        b.classList.toggle('on',on);
        b.setAttribute('aria-pressed',on?'true':'false');
        b.setAttribute('aria-label',(on?'شيل «':'ضيف «')+t.ar+(on?'» من المفضلة':'» للمفضلة'));
      }
      b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); favToggle(t.id); paint(); buildFavSection(); });
      paint();
      card.appendChild(b);
    });
  }
  function addShareButton(){
    var t=currentTool(); if(!t) return;
    var hero=document.querySelector('.hero'); if(!hero||hero.querySelector('.share-btn')) return;
    var icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
    var b=document.createElement('button');
    b.type='button'; b.className='share-btn';
    b.innerHTML=icon+' مشاركة الأداة';
    b.addEventListener('click',function(){
      var url=location.href.split('#')[0];
      if(navigator.share){
        navigator.share({title:document.title,url:url}).catch(function(){});
        return;
      }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(function(){
          b.textContent='اتنسخ لينك الصفحة';
          setTimeout(function(){ b.innerHTML=icon+' مشاركة الأداة'; },1800);
        },function(){ b.textContent='النسخ مش متاح'; });
      }
    });
    hero.appendChild(b);
  }

  var GUIDES={
    'compress-images.html':[['compress-image-mobile.html','إزاي أضغط صورة من الموبايل؟'],['compress-image-to-size.html','دليل ضغط صورة لحجم معين']],
    'pdf-to-word.html':[['pdf-to-word-arabic.html','دليل تحويل PDF إلى Word بالعربي']],
    'tafqeet.html':[['tafqeet-amount-words.html','دليل تفقيط المبلغ بالحروف']],
    'pdf-to-images.html':[['pdf-to-images-guide.html','دليل تحويل PDF إلى صور']],
    'images-to-pdf.html':[['images-to-pdf-guide.html','دليل تحويل الصور إلى PDF']],
    'heic-to-jpg.html':[['heic-to-jpg-guide.html','دليل تحويل HEIC إلى JPG']],
    'word-to-pdf.html':[['word-to-pdf-arabic.html','دليل تحويل Word إلى PDF بالعربي']],
    'compress-pdf.html':[['compress-pdf-guide.html','دليل ضغط ملفات PDF']],
    'watermark-images.html':[['watermark-image-mobile.html','دليل العلامة المائية من الموبايل']],
    'resize-images.html':[['instagram-image-size.html','مقاسات انستجرام وفيسبوك']],
    'convert-images.html':[['png-to-jpg.html','دليل تحويل PNG وJPG']],
    'collage-images.html':[['merge-images-one.html','دليل دمج الصور']],
    'number-pdf.html':[['pdf-page-numbers.html','دليل ترقيم صفحات PDF']],
    'extract-images.html':[['extract-images-pdf.html','دليل استخراج الصور من PDF']],
    'rotate-pdf.html':[['rotate-pdf-guide.html','دليل تدوير صفحات PDF']],
    'text-diff.html':[['compare-two-texts.html','دليل مقارنة نصين']],
    'text-to-speech.html':[['arabic-text-to-speech.html','دليل النص إلى صوت عربي']],
    'arabic-digits.html':[['arabic-english-numbers.html','دليل تحويل الأرقام']],
    'hijri-date.html':[['hijri-gregorian-guide.html','دليل التحويل بين الهجري والميلادي']]
  };
  function addGuideLink(){
    var t=currentTool(); if(!t) return;
    var list=GUIDES[t.href]; if(!list) return;
    var hero=document.querySelector('.hero'); if(!hero) return;
    list.forEach(function(g){
      if(hero.querySelector('a[href="'+g[0]+'"]')) return;
      var a=document.createElement('a');
      a.className='share-btn guide-link';
      a.href=g[0];
      a.textContent=g[1]+' ←';
      hero.appendChild(a);
    });
  }

  function ready(fn){
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn);
    else fn();
  }

  ready(function(){
    buildHeaderControls();
    buildDrawer();
    addSiteLinks();
    wireCardStars();
    buildFavSection();
    buildRecentSection();
    addShareButton();
    addGuideLink();
    var __ct=currentTool(); if(__ct) recentPush(__ct.id);
    applyTheme(savedTheme());
    toolPageIcon();
    addDropHints();
    buildTopUsed();
    buildHistorySection();
    renderHistory();
    handleReuseHash();
    wireHeroSearch();
    watchProgress();
    if(location.hash==='#menu') openDrawer();
  });

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape') closeDrawer();
  });

  /* ---- installable app ---- */
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }
  var installBtn=document.getElementById('install'),deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    if(installBtn) installBtn.hidden=false;
  });
  if(installBtn){
    installBtn.addEventListener('click',function(){
      if(!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function(){deferred=null;installBtn.hidden=true;});
    });
  }
  window.addEventListener('appinstalled',function(){ if(installBtn) installBtn.hidden=true; });
})();
