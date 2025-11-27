(function(){
  // Year in footer
  document.addEventListener('DOMContentLoaded', function(){
    var y = new Date().getFullYear();
    var el = document.getElementById('hb-year');
    if(el) el.textContent = y;

    // Audio control
    var audio = document.getElementById('hb-bg-audio');
    var btn = document.getElementById('hb-audio-toggle');
    try {
      var pref = localStorage.getItem('hb-audio') || 'off';
      if(pref === 'on'){ audio && audio.play().catch(()=>{}); if(btn) btn.setAttribute('aria-pressed','true'); btn.textContent='■ Música'; }
      if(btn){
        btn.addEventListener('click', function(e){
          var p = btn.getAttribute('aria-pressed') === 'true';
          if(p){ audio && audio.pause(); btn.setAttribute('aria-pressed','false'); localStorage.setItem('hb-audio','off'); btn.textContent='▶︎ Música'; }
          else { audio && audio.play().catch(()=>{}); btn.setAttribute('aria-pressed','true'); localStorage.setItem('hb-audio','on'); btn.textContent='■ Música'; }
        });
      }
    } catch(e){ console.warn('Audio prefs not available'); }

    // Plan buttons (stub for integration)
    document.querySelectorAll('.hb-buy').forEach(function(b){
      b.addEventListener('click', function(e){ e.preventDefault(); var plan = b.dataset.plan || 'unknown'; window.location.hash = 'buy-'+plan; alert('Seleccionaste el plan: '+plan); });
    });

    // subtle parallax hero background
    if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
      var heroBg = document.querySelector('.hb-hero-bg');
      window.addEventListener('mousemove', function(ev){
        if(!heroBg) return;
        var x = (ev.clientX / window.innerWidth - 0.5) * 10;
        var y = (ev.clientY / window.innerHeight - 0.5) * 6;
        heroBg.style.transform = 'translate3d('+x+'px,'+y+'px,0)';
      });
    }
  });
})();
