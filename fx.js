
// Visual FX helpers (confetti + shake)
(function(){
  function confettiBurst(x, y, count=28){
    const colors=['#ff6ec7','#5b9dff','#22c55e','#f59e0b','#ef4444','#a78bfa'];
    for(let i=0;i<count;i++){
      const el=document.createElement('div');
      el.className='confetti';
      el.style.left=x+'px'; el.style.top=y+'px';
      el.style.background=colors[i%colors.length];
      const dx=(Math.random()*2-1)*140;
      const dy=(Math.random()*-1)*180-60;
      el.style.setProperty('--tx', dx+'px');
      el.style.setProperty('--ty', dy+'px');
      document.body.appendChild(el);
      setTimeout(()=>el.remove(), 1000);
    }
  }
  function shake(el){ if(!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),400); }
  window.KPFX={confettiBurst, shake};
})();
