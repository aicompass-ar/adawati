(function(){
  var KEY='adawati-theme', root=document.documentElement;

  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function systemDark(){ return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }

  function isDark(){
    var t=root.getAttribute('data-theme');
    return t ? t==='dark' : systemDark();
  }

  function apply(mode){
    if(mode==='light'||mode==='dark'){ root.setAttribute('data-theme',mode); }
    else { root.removeAttribute('data-theme'); }
    var dark = mode ? mode==='dark' : systemDark();
    var m=document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', dark ? '#0a1413' : '#0d7d70');
    var sw=document.querySelector('.switch');
    if(sw) sw.setAttribute('aria-checked', dark ? 'true' : 'false');
  }

  /* the choice (or the system default) applies before anything else */
  apply(saved());

  function toggleTheme(){
    var next = isDark() ? 'light' : 'dark';
    try{ localStorage.setItem(KEY,next); }catch(e){}
    apply(next);
  }

  if(window.matchMedia){
    var mq=window.matchMedia('(prefers-color-scheme: dark)');
    var onSys=function(){ if(!saved()) apply(null); };
    if(mq.addEventListener) mq.addEventListener('change',onSys);
    else if(mq.addListener) mq.addListener(onSys);
  }

  var LOGO='<span class="logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round"><path d="M4 7.5h9M18.5 7.5H20M4 16.5h4M13 16.5h7"/><circle cx="15.5" cy="7.5" r="2.3"/><circle cx="10.5" cy="16.5" r="2.3"/></svg></span>';

  var TOOLS=[
    ['index.html','الرئيسية'],
    ['compress-images.html','ضغط الصور'],
    ['images-to-pdf.html','صور إلى PDF'],
    ['pdf-tools.html','دمج وتقسيم PDF'],
    ['compress-pdf.html','ضغط ملفات PDF'],
    ['pdf-to-images.html','PDF إلى صور'],
    ['crop-rotate.html','قص وتدوير الصور'],
    ['heic-to-jpg.html','HEIC إلى JPG']
  ];

  var ICON_MENU='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var ICON_MOON='<svg class="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>';
  var ICON_SUN='<svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
  var ICON_X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function currentFile(){
    var p=location.pathname.split('/').pop();
    return p||'index.html';
  }

  function buildDrawer(){
    if(document.getElementById('drawer')) return;
    var here=currentFile();
    var links=TOOLS.map(function(t){
      var cur = t[0]===here ? ' aria-current="page"' : '';
      return '<a href="'+t[0]+'"'+cur+'><span class="dot"></span>'+t[1]+'</a>';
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
      '<nav class="drawer-nav">'+links+'</nav>'+
      '<div class="drawer-foot"><span>الوضع الليلي</span>'+
        '<button type="button" class="switch" role="switch" aria-checked="false" aria-label="الوضع الليلي"></button>'+
      '</div>';

    document.body.appendChild(scrim);
    document.body.appendChild(dr);
    dr.querySelector('.drawer-close').addEventListener('click',closeDrawer);
    scrim.addEventListener('click',closeDrawer);
    dr.querySelector('.switch').addEventListener('click',toggleTheme);
    Array.prototype.forEach.call(dr.querySelectorAll('.drawer-nav a'),function(a){
      a.addEventListener('click',closeDrawer);
    });
    apply(saved());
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

    var tb=document.createElement('button');
    tb.type='button';
    tb.className='iconbtn theme-btn';
    tb.setAttribute('aria-label','تبديل الوضع الليلي');
    tb.innerHTML=ICON_MOON+ICON_SUN;
    tb.addEventListener('click',toggleTheme);

    hd.appendChild(mb);
    hd.appendChild(tb);
  }

  function ready(fn){
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn);
    else fn();
  }

  ready(function(){
    buildHeaderControls();
    buildDrawer();
    apply(saved());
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
  var btn=document.getElementById('install'),deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    if(btn) btn.hidden=false;
  });
  if(btn){
    btn.addEventListener('click',function(){
      if(!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function(){deferred=null;btn.hidden=true;});
    });
  }
  window.addEventListener('appinstalled',function(){if(btn) btn.hidden=true;});
})();
