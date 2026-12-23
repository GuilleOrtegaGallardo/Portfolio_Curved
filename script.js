(function(){
  "use strict";
  var stage = document.getElementById('stage');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var N = cards.length;
  var dotsBox = document.getElementById('dots');
  var curNum = document.getElementById('curNum');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DETAILS = [
    { k:'Proyecto final · DAW', t:'TFG_GOG',
      d:'Mi proyecto final del DAW: una aplicación de gestión de laboratorio que genera etiquetas con código de barras para identificar las muestras. Es el proyecto que enseño primero, porque resuelve un problema real de principio a fin.',
      chips:['Gestión de laboratorio','Etiquetas','Código de barras','GitHub: TFG_GOG'] },
    { k:'DAM · Programación multimedia y dispositivos móviles', t:'PMDM · Android',
      d:'Las prácticas de Android del DAM que estoy cursando ahora, subidas a GitHub tema a tema (del 3 al 6, y creciendo). Android Studio es el entorno de trabajo de esta asignatura.',
      chips:['Android','Android Studio','DAM en curso','GitHub: DAM-PMDM-Android'] },
    { k:'DAM · Programación de servicios y procesos', t:'PSP · Java',
      d:'Hilos, concurrencia y comunicación entre procesos en Java. Las tres prácticas están entregadas y la asignatura queda cerrada hasta el examen presencial de enero.',
      chips:['Java','Concurrencia','DAM en curso','GitHub: DAM-PSP-Java'] },
    { k:'DAM · Sistemas de gestión empresarial', t:'SGE',
      d:'Cómo funciona por dentro el software de gestión de una empresa: procesos, datos y la lógica que hay detrás de un ERP. Es la asignatura que conecta mi parte técnica con el negocio.',
      chips:['Gestión empresarial','ERP','DAM en curso'] },
    { k:'Prácticas · DAW', t:'ADA Sistemas',
      d:'En las prácticas del DAW hacía mejoras de frontend y tocaba bases de datos en un entorno real de empresa. De ahí viene mi especialidad: Java, frontend y bases de datos.',
      chips:['Frontend','Bases de datos','DAW titulado'] },
    { k:'Formación · Eficiencia energética', t:'Energía solar',
      d:'Antes de la informática me titulé en eficiencia energética y energía solar térmica: diseño de instalaciones solares térmicas y fotovoltaicas, experiencia en auditoría energética y prácticas en Agenex. Mi enfoque principal hoy es el desarrollo.',
      chips:['Solar térmica','Fotovoltaica','Auditoría energética','Agenex'] }
  ];

  var pos = 0;              // posición continua (puede ser fraccionaria al arrastrar)
  var angle = 30, depth = 175, gapPct = 76;
  var animId = null, currentIndex = -1;

  /* ---------- Dots ---------- */
  var dots = DETAILS.map(function(item, i){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'dot';
    b.setAttribute('aria-label', 'Ir a ' + item.t);
    b.innerHTML = '<i></i>';
    b.addEventListener('click', function(){ goToIndex(i); });
    dotsBox.appendChild(b);
    return b;
  });

  function wrapOffset(i){
    var o = (i - pos) % N;
    if (o > N/2) o -= N;
    if (o < -N/2) o += N;
    return o;
  }
  function nearestIndex(){
    var i = Math.round(pos) % N;
    return (i + N) % N;
  }

  function render(){
    var cardW = cards[0].offsetWidth || 350;
    var spacing = cardW * gapPct / 100;
    cards.forEach(function(card, i){
      var o = wrapOffset(i);
      var a = Math.abs(o);
      var x = o * spacing;
      var z = -a * depth;
      var y = Math.pow(a, 1.6) * 16;
      var ry = o * angle;
      var rz = o * 1.6;
      var scale = 1 - Math.min(a, 3) * 0.045;
      card.style.transform =
        'translate(-50%,-50%) translateX(' + x.toFixed(1) + 'px) translateY(' + y.toFixed(1) + 'px)' +
        ' translateZ(' + z.toFixed(1) + 'px) rotateY(' + ry.toFixed(2) + 'deg)' +
        ' rotateZ(' + rz.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';
      var fade = Math.max(0, Math.min(1, (3.15 - a) / 0.75));
      card.style.opacity = ((1 - Math.min(a,3) * 0.2) * fade).toFixed(3);
      card.style.filter = 'brightness(' + (1 - Math.min(a,3) * 0.13).toFixed(3) + ') saturate(' + (1 - Math.min(a,3) * 0.12).toFixed(3) + ')';
      card.style.zIndex = String(100 - Math.round(a * 10));
      card.style.pointerEvents = a > 2.6 ? 'none' : 'auto';
      card.setAttribute('aria-hidden', a > 0.5 ? 'true' : 'false');
    });
    var idx = nearestIndex();
    if (idx !== currentIndex) setDetail(idx);
  }

  function setDetail(idx){
    currentIndex = idx;
    var item = DETAILS[idx];
    document.documentElement.style.setProperty('--accent', cards[idx].getAttribute('data-accent'));
    curNum.textContent = ('0' + (idx + 1)).slice(-2);
    dots.forEach(function(d, i){ d.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
    var box = document.getElementById('detailBox');
    document.getElementById('detailKicker').textContent = item.k;
    document.getElementById('detailTitle').textContent = item.t;
    document.getElementById('detailText').textContent = item.d;
    document.getElementById('detailMeta').innerHTML = item.chips.map(function(c, i){
      return '<span class="chip' + (i === 0 ? ' hot' : '') + '" style="--a2:' + cards[idx].getAttribute('data-accent') + '">' + c + '</span>';
    }).join('');
    if (!reduced){
      box.classList.remove('fade'); void box.offsetWidth; box.classList.add('fade');
    }
  }

  /* ---------- Animación con snap ---------- */
  function animateTo(target, duration){
    if (animId) cancelAnimationFrame(animId);
    if (reduced || duration === 0){ pos = target; render(); return; }
    var start = pos, t0 = performance.now();
    duration = duration || 620;
    function frame(now){
      var t = Math.min(1, (now - t0) / duration);
      var e = 1 - Math.pow(1 - t, 3);
      pos = start + (target - start) * e;
      render();
      if (t < 1) animId = requestAnimationFrame(frame);
      else animId = null;
    }
    animId = requestAnimationFrame(frame);
  }
  function step(dir){ animateTo(Math.round(pos) + dir); restartAuto(); }
  function goToIndex(i){
    var o = wrapOffset(i);
    animateTo(pos + o);
    restartAuto();
  }

  document.getElementById('prevBtn').addEventListener('click', function(){ step(-1); });
  document.getElementById('nextBtn').addEventListener('click', function(){ step(1); });
  stage.addEventListener('keydown', function(e){
    if (e.key === 'ArrowLeft'){ e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight'){ e.preventDefault(); step(1); }
  });

  /* Click en tarjeta lateral -> al centro (si no fue un arrastre) */
  cards.forEach(function(card, i){
    card.addEventListener('click', function(){
      if (dragMoved) return;
      if (i !== nearestIndex()) goToIndex(i);
    });
  });

  /* ---------- Arrastre con inercia ---------- */
  var dragging = false, dragMoved = false, startX = 0, startPos = 0;
  var lastX = 0, lastT = 0, velocity = 0;

  stage.addEventListener('pointerdown', function(e){
    dragging = true; dragMoved = false;
    startX = lastX = e.clientX; startPos = pos; lastT = performance.now(); velocity = 0;
    if (animId){ cancelAnimationFrame(animId); animId = null; }
    stage.setPointerCapture(e.pointerId);
    pauseAuto();
  });
  stage.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 6) dragMoved = true;
    var cardW = cards[0].offsetWidth || 350;
    pos = startPos - dx / (cardW * 0.85);
    var now = performance.now();
    if (now > lastT){
      velocity = (e.clientX - lastX) / (now - lastT); // px/ms
      lastX = e.clientX; lastT = now;
    }
    render();
  });
  function endDrag(){
    if (!dragging) return;
    dragging = false;
    var cardW = cards[0].offsetWidth || 350;
    var fling = -velocity * 190 / (cardW * 0.85);
    fling = Math.max(-2, Math.min(2, fling));
    animateTo(Math.round(pos + fling), 560);
    restartAuto();
    setTimeout(function(){ dragMoved = false; }, 60);
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* Rueda horizontal (trackpad) */
  var wheelAcc = 0, wheelLock = false;
  stage.addEventListener('wheel', function(e){
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (wheelLock) return;
    wheelAcc += e.deltaX;
    if (Math.abs(wheelAcc) > 42){
      step(wheelAcc > 0 ? 1 : -1);
      wheelAcc = 0; wheelLock = true;
      setTimeout(function(){ wheelLock = false; }, 480);
    }
  }, { passive:false });

  /* ---------- Giro automático ---------- */
  var autoOn = !reduced, autoTimer = null, hovering = false;
  var autoToggle = document.getElementById('autoToggle');
  autoToggle.setAttribute('aria-pressed', autoOn ? 'true' : 'false');
  function scheduleAuto(){
    clearTimeout(autoTimer);
    if (!autoOn || hovering || dragging) return;
    autoTimer = setTimeout(function(){
      if (!document.hidden) animateTo(Math.round(pos) + 1, 760);
      scheduleAuto();
    }, 4200);
  }
  function pauseAuto(){ clearTimeout(autoTimer); }
  function restartAuto(){ scheduleAuto(); }
  autoToggle.addEventListener('click', function(){
    autoOn = !autoOn;
    autoToggle.setAttribute('aria-pressed', autoOn ? 'true' : 'false');
    scheduleAuto();
  });
  stage.addEventListener('pointerenter', function(){ hovering = true; pauseAuto(); });
  stage.addEventListener('pointerleave', function(){ hovering = false; scheduleAuto(); });
  stage.addEventListener('focusin', function(){ hovering = true; pauseAuto(); });
  stage.addEventListener('focusout', function(){ hovering = false; scheduleAuto(); });

  /* ---------- Sliders + código en vivo ---------- */
  var codeBlock = document.getElementById('codeBlock');
  function codeText(){
    return '.escena { perspective: 1500px; }\n' +
      '.tarjeta {\n' +
      '  transform:\n' +
      '    translateX(calc(var(--offset) * ' + gapPct + '%))\n' +
      '    translateZ(calc(abs(var(--offset)) * -' + depth + 'px))\n' +
      '    rotateY(calc(var(--offset) * ' + angle + 'deg));\n' +
      '}';
  }
  function paintCode(){
    codeBlock.innerHTML =
      '<span class="p">.escena</span> { <span class="p">perspective</span>: <span class="v">1500px</span>; }\n' +
      '<span class="p">.tarjeta</span> {\n' +
      '  <span class="p">transform</span>:\n' +
      '    translateX(calc(var(--offset) * <span class="v">' + gapPct + '%</span>))\n' +
      '    translateZ(calc(abs(var(--offset)) * <span class="v">-' + depth + 'px</span>))\n' +
      '    rotateY(calc(var(--offset) * <span class="v">' + angle + 'deg</span>));\n' +
      '} <span class="c">/* --offset: 0 centro, ±1, ±2 laterales */</span>';
  }
  function bindSlider(id, outId, suffix, apply){
    var input = document.getElementById(id), out = document.getElementById(outId);
    input.addEventListener('input', function(){
      apply(parseInt(input.value, 10));
      out.textContent = input.value + suffix;
      render(); paintCode();
    });
  }
  bindSlider('curveRange', 'curveOut', '°', function(v){ angle = v; });
  bindSlider('depthRange', 'depthOut', 'px', function(v){ depth = v; });
  bindSlider('gapRange', 'gapOut', '%', function(v){ gapPct = v; });

  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    function done(ok){
      copyBtn.textContent = ok ? '¡Copiado!' : 'Selecciona el código y cópialo';
      setTimeout(function(){ copyBtn.textContent = 'Copiar código'; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(codeText()).then(function(){ done(true); }, function(){ done(false); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = codeText(); document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
  });

  window.addEventListener('resize', render);
  paintCode();
  render();
  scheduleAuto();
})();
