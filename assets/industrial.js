(() => {
  const dialog = document.querySelector('dialog');
  const image = dialog.querySelector('img');
  const output = dialog.querySelector('output');
  let adjustments = [], images = [], index = 0, start, alt;
  const stage = document.createElement('section');
  stage.className = 'photo-stage';
  image.replaceWith(stage);
  stage.append(image);
  const zoom = document.createElement('button');
  zoom.type = 'button';
  zoom.dir = 'ltr';
  output.after(zoom);
  function magnify(enabled) {
    stage.classList.toggle('zoomed', enabled);
    zoom.textContent = enabled ? '1×' : '2×';
    stage.scrollLeft = (stage.scrollWidth-stage.clientWidth)/2 * (document.dir === 'rtl' ? -1 : 1);
    stage.scrollTop = (stage.scrollHeight-stage.clientHeight)/2;
  }
  zoom.onclick = image.onclick = () => magnify(!stage.classList.contains('zoomed'));
  stage.addEventListener('touchstart',e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend',e => {
    if (!start || stage.classList.contains('zoomed')) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) show(index+(dx<0?1:-1));
    start=null;
  }, {passive:true});
  function show(n) {
    index = (n + images.length) % images.length;
    magnify(false);
    image.alt = alt+' · '+(index+1)+' / '+images.length;
    image.style.cssText = adjustments[index];
    image.src = images[index];
    output.value = (index+1)+' / '+images.length;
  }
  document.querySelectorAll('[data-gallery]').forEach(button => {
    button.onclick = () => {
      adjustments = button.dataset.adjust.split("|");
      images = button.dataset.gallery.split(' ');
      alt = button.querySelector('img').alt;
      show(0);
      dialog.showModal();
    };
  });
  dialog.querySelector('#close').onclick = () => dialog.close();
  dialog.querySelector('#prev').onclick = () => show(index-1);
  dialog.querySelector('#next').onclick = () => show(index+1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowRight') show(index+1);
    if (e.key === 'ArrowLeft') show(index-1);
  };
  const tools=document.querySelector('.iw-tools');
  if(!tools)return;
  const cards=[...document.querySelectorAll('.iw article')];
  const search=document.querySelector('#iw-find'), size=document.querySelector('#iw-size');
  const buttons=[...document.querySelectorAll('.filters button')];
  const compare=document.querySelector('#iw-compare');
  const chosen=new Set();
  let kind='';
  const compactCode = s=>s.normalize('NFKC').toUpperCase().replace(/[\s_‐‑‒–—-]/g,'');
  function apply(){
    let count=0;
    for(const a of cards){
      const length=a.querySelector('[data-industrial-model]').dataset.length;
      a.hidden=!!((kind && kind!==a.dataset.kind)||(size?.value && length!==size.value)||!compactCode(a.id).includes(compactCode(search.value)));
      if(!a.hidden)count++;
    }
    buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===kind));
    document.querySelector('#iw-count').textContent=count+' / '+cards.length;
  }
  function reset(){
    kind='';search.value='';if(size)size.value='';apply();
  }
  function render(){
    compare.replaceChildren();
    for(const a of chosen){
      const box=document.createElement('div');
      for(const selector of ['small','h3','dl','[data-industrial-model]'])box.append(a.querySelector(selector).cloneNode(true));
      const remove=document.createElement('button');
      remove.textContent='×';remove.setAttribute('aria-label','× '+a.id);
      remove.onclick=()=>{chosen.delete(a);render()};
      box.append(remove);compare.append(box);
    }
    for(const a of cards){
      const c=a.querySelector('.iw-opt input');
      c.checked=chosen.has(a);c.disabled=!c.checked&&chosen.size===2;
    }
    document.querySelector('#iw-limit').textContent=chosen.size+' / 2';
  }
  document.querySelectorAll('.iw-tools,.iw-match,.iw-opt,.filters').forEach(x=>x.hidden=false);
  cards.forEach(a=>a.querySelector('.iw-opt input').onchange=e=>{
    if(e.target.checked)chosen.add(a);else chosen.delete(a);
    render();
  });
  buttons.forEach(b=>b.onclick=()=>{kind=b.dataset.filter;apply()});
  search.oninput=apply;if(size)size.onchange=apply;
  document.querySelector('#iw-reset').onclick=()=>{reset();chosen.clear();render()};
  window.addEventListener('hashchange',()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(target?.hidden&&cards.includes(target)){reset();target.scrollIntoView()}
  });
  apply();
})();
