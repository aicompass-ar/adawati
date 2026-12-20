/* أدواتي — مساعدات مشتركة لأدوات الصور */
window.AT = (function () {
  function $(id) { return document.getElementById(id); }
  function show(el) { if (el) el.hidden = false; }
  function hide(el) { if (el) el.hidden = true; }
  function fmt(n) {
    if (n == null || isNaN(n)) return '—';
    if (n < 1024) return n + ' بايت';
    if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' ك.ب';
    return (n / 1048576).toFixed(1) + ' م.ب';
  }
  function progress(p, t) { if (window.AdawatiProgress) window.AdawatiProgress.set(p, t); }
  function progShow(t) { if (window.AdawatiProgress) window.AdawatiProgress.show(t); }
  function progHide() { if (window.AdawatiProgress) window.AdawatiProgress.hide(); }

  function loadImage(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error('الصورة «' + file.name + '» مش مقروءة')); };
      im.src = url;
    });
  }
  function toBlob(canvas, type, q) {
    return new Promise(function (res) {
      canvas.toBlob(function (b) { res(b); }, type, q);
    });
  }
  function baseName(name) { return String(name || 'image').replace(/\.[^.]+$/, ''); }
  function extFor(type) { return type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg'; }

  function dlLink(blob, name, label) {
    var a = document.createElement('a');
    a.className = 'btn';
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.textContent = label || ('تنزيل ' + name);
    return a;
  }

  function row(name, sub) {
    var el = document.createElement('div');
    el.className = 'item';
    el.innerHTML = '<div class="nm"><b></b><small></small></div>';
    el.querySelector('b').textContent = name;
    el.querySelector('small').textContent = sub || '';
    return el;
  }

  function wireDrop(drop, input, onFiles) {
    input.addEventListener('change', function (e) {
      var f = Array.prototype.slice.call(e.target.files || []);
      input.value = '';
      if (f.length) onFiles(f);
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('drag'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('drag'); });
    });
    drop.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        onFiles(Array.prototype.slice.call(e.dataTransfer.files));
      }
    });
  }

  function isImage(f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name); }

  return {
    $: $, show: show, hide: hide, fmt: fmt, progress: progress,
    progShow: progShow, progHide: progHide, loadImage: loadImage,
    toBlob: toBlob, baseName: baseName, extFor: extFor, dlLink: dlLink,
    row: row, wireDrop: wireDrop, isImage: isImage
  };
})();
