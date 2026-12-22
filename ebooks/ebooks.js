/* IAMJASYRA Ebooks & Guides page
   Loaded by the Kajabi snippets. Content (prices, links, copy, images) lives in products.json.
   Kajabi: one block with <div class="jx-eb" data-eb-part="all"></div> (whole page, with filter tabs),
   or separate blocks with data-eb-part="header|bundle|ebook|free".
   Links: /ebooks#bundles, #ebooks, #free-guides show that section; /ebooks#<product id> opens its details. */
(function(){
var me=document.currentScript||document.querySelector('script[src*="ebooks.js"]');
var BASE=me?me.src.replace(/[^\/]*$/,''):'';

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function abs(u){return /^https?:\/\//.test(u||'')?u:BASE+(u||'')}

function render(D){
  var P=D.products||[], byId={};
  P.forEach(function(p){byId[p.id]=p});
  // A bundle's topics are the topics of the guides inside it, unless it lists its own.
  P.forEach(function(p){ if(p.type==='bundle'&&!p.topics){ var t={};
    (p.includes||[]).forEach(function(id){(byId[id]&&byId[id].topics||[]).forEach(function(x){t[x]=1})}); p.topics=Object.keys(t); } });
  function value(p){return (p.includes||[]).reduce(function(t,id){return t+(byId[id]?byId[id].price:0)},0)}
  function priceHTML(p){
    if(p.type==='free') return '<div class="eb-price"><span class="eb-now">Free</span></div>';
    var v=value(p), h='<div class="eb-price"><span class="eb-now">$'+esc(p.price)+'</span>';
    if(v>p.price) h+='<span class="eb-was">$'+v+'</span><span class="eb-save">Save $'+(v-p.price)+'</span>';
    return h+'</div>';
  }
  function btnHTML(p){
    var label=p.type==='free'?'Get it free':'Buy now';
    var cls='eb-btn'+(p.type==='free'?' ghost':'')+(p.link?'':' todo');
    return '<a class="'+cls+'" href="'+esc(p.link||'#')+'"'+(p.link?'':' onclick="return false"')+'>'+label+'</a>';
  }
  function meta(p){
    if(p.type==='bundle') return (p.includes||[]).length+' guides';
    return p.pages||(p.type==='free'?'Free download':'');
  }
  function card(p){
    var badge=p.badge?'<span class="eb-badge'+(p.badge==='New'?' mint':'')+'">'+esc(p.badge)+'</span>':'';
    return '<article class="eb-card" data-eb-topics="'+esc((p.topics||[]).join(' '))+'">'+badge+
      '<button class="eb-open" data-eb-id="'+esc(p.id)+'" aria-label="See details for '+esc(p.title)+'"><img loading="lazy" src="'+esc(abs(p.img))+'" alt="'+esc(p.title)+' cover"></button>'+
      '<div class="eb-info"><span class="eb-meta">'+esc(meta(p))+'</span>'+
      '<button class="eb-open" data-eb-id="'+esc(p.id)+'"><h3>'+esc(p.title)+'</h3></button>'+
      '<p class="eb-desc">'+esc(p.desc)+'</p>'+priceHTML(p)+btnHTML(p)+'</div></article>';
  }

  var H=D.header||{}, secs=D.sections||[];
  function headHTML(tabs){
    return '<header class="eb-head">'+(H.kicker?'<p class="eb-kicker">'+esc(H.kicker)+'</p>':'')+'<h1>'+esc(H.title)+'</h1><p class="eb-intro">'+esc(H.intro)+'</p>'+(tabs?'':
      '<nav class="eb-tabs" aria-label="Jump to a section">'+secs.map(function(s){return '<a href="#'+esc(s.anchor)+'">'+esc(s.title)+'</a>'}).join('')+'</nav>')+'</header>';
  }
  function secHTML(s,withId){
    return '<section class="eb-sec" data-sec="'+esc(s.type)+'"'+(withId?' id="'+esc(s.anchor)+'"':'')+'><h2>'+esc(s.title)+'</h2><p class="eb-sec-sub">'+esc(s.sub)+'</p><div class="eb-grid">'+
      P.filter(function(p){return p.type===s.type}).map(card).join('')+'</div></section>';
  }
  var S=D.stores, TP=D.topics||[], PR=D.promo;
  function storesHTML(){
    if(!S||!(S.items||[]).length) return '';
    var arrow='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
    return '<section class="eb-stores"><h2>'+esc(S.title)+'</h2><div class="eb-chips">'+
      S.items.map(function(s){return '<a class="eb-chip" href="'+esc(s.link||'#')+'" target="_blank" rel="noopener sponsored"><span class="eb-ini" aria-hidden="true">'+esc(s.initial||String(s.name).charAt(0))+'</span>'+esc(s.name)+arrow+'</a>'}).join('')+
      (S.more?'<a class="eb-stores-more" href="'+esc(S.more.link)+'">'+esc(S.more.label)+'</a>':'')+'</div></section>';
  }
  function topicsHTML(){
    if(!TP.length) return '';
    return '<div class="eb-topics" role="group" aria-label="Filter by topic"><span class="eb-topics-l">Topic</span><button type="button" data-eb-topic="all" aria-pressed="true">All topics</button>'+
      TP.map(function(t){return '<button type="button" data-eb-topic="'+esc(t.id)+'" aria-pressed="false">'+esc(t.label)+'</button>'}).join('')+'</div>';
  }
  function promoHTML(){
    return PR?'<section class="eb-promo"><div><p class="eb-promo-t">'+esc(PR.title)+'</p><p class="eb-promo-x">'+esc(PR.text)+'</p></div><a class="eb-btn" href="'+esc(PR.link)+'">'+esc(PR.button)+'</a></section>':'';
  }
  function footHTML(){return D.contactEmail?'<p class="eb-foot">Questions about an order? Email <a href="mailto:'+esc(D.contactEmail)+'">'+esc(D.contactEmail)+'</a></p>':''}
  document.querySelectorAll('.jx-eb[data-eb-part]').forEach(function(el){
    var part=el.getAttribute('data-eb-part');
    if(part==='all'){
      el.innerHTML=headHTML(true)+storesHTML()+
        '<div class="eb-filter"><nav class="eb-tabs" role="tablist" aria-label="Filter guides"><button role="tab" data-eb-show="all" aria-selected="true">All</button>'+
        secs.map(function(s){return '<button role="tab" data-eb-show="'+esc(s.anchor)+'" aria-selected="false">'+esc(s.title)+'</button>'}).join('')+'</nav>'+topicsHTML()+'</div>'+
        secs.map(function(s){return secHTML(s,true)}).join('')+
        '<p class="eb-empty" hidden>Nothing matches that yet. Try another topic.</p>'+promoHTML()+footHTML();
      var btns=el.querySelectorAll('[data-eb-show]'), tbtns=el.querySelectorAll('[data-eb-topic]'), cur={sec:'all',topic:'all'};
      var apply=function(){
        btns.forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-eb-show')===cur.sec)});
        tbtns.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-eb-topic')===cur.topic)});
        var any=false;
        secs.forEach(function(s){var x=el.querySelector('#'+s.anchor); if(!x) return;
          var n=0; x.querySelectorAll('.eb-card').forEach(function(c){
            var ok=cur.topic==='all'||(' '+c.getAttribute('data-eb-topics')+' ').indexOf(' '+cur.topic+' ')>-1; c.hidden=!ok; if(ok) n++; });
          x.hidden=!((cur.sec==='all'||cur.sec===s.anchor)&&n>0); if(!x.hidden) any=true; });
        el.querySelector('.eb-empty').hidden=any;
      };
      var toFilter=function(){var t=el.querySelector('.eb-filter');if(t&&t.getBoundingClientRect().top<0)t.scrollIntoView()};
      var show=function(k){cur.sec=k;apply()};
      btns.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-eb-show'));toFilter()})});
      tbtns.forEach(function(b){b.addEventListener('click',function(){cur.topic=b.getAttribute('data-eb-topic');apply();toFilter()})});
      el.__ebShow=show;
      return;
    }
    if(part==='header'){ el.innerHTML=headHTML(false); return; }
    var s=secs.filter(function(x){return x.type===part})[0]; if(!s) return;
    if(!el.id) el.id=s.anchor;
    el.innerHTML=secHTML(s,false)+(s===secs[secs.length-1]?footHTML():'');
  });

  var modal=document.createElement('div');
  modal.className='jx-eb eb-modal'; modal.hidden=true;
  modal.innerHTML='<div class="eb-backdrop" data-eb-close></div><div class="eb-dialog" role="dialog" aria-modal="true" aria-labelledby="eb-m-title">'+
    '<button class="eb-x" data-eb-close aria-label="Close">&times;</button><div class="eb-m-img"><img alt=""></div><div class="eb-m-body"></div></div>';
  document.body.appendChild(modal);
  var body=modal.querySelector('.eb-m-body'), mimg=modal.querySelector('.eb-m-img img'), lastFocus;

  function open(id){
    var p=byId[id]; if(!p) return;
    lastFocus=document.activeElement;
    mimg.src=abs(p.img); mimg.alt=p.title+' cover';
    var h='<span class="eb-meta">'+esc(meta(p))+'</span><h3 id="eb-m-title">'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p>';
    if(p.inside) h+='<div class="eb-m-label">What\u2019s inside</div><ul>'+p.inside.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
    if(p.includes){
      h+='<div class="eb-m-label">Included in this bundle</div><div class="eb-incl">'+p.includes.map(function(i){var e=byId[i];return e?
        '<a href="#'+esc(e.id)+'" data-eb-id="'+esc(e.id)+'"><img src="'+esc(abs(e.img))+'" alt="">'+esc(e.title)+' <span class="p">'+esc(e.pages||'')+' \u00b7 $'+esc(e.price)+'</span></a>':''}).join('')+'</div>';
    }
    if(p.type==='ebook'){
      var b=P.filter(function(x){return x.type==='bundle'&&(x.includes||[]).indexOf(p.id)>-1}).sort(function(a,c){return (value(c)-c.price)-(value(a)-a.price)})[0];
      if(b) h+='<p class="eb-m-label" style="color:var(--jx-muted)">Also in the <a href="#'+esc(b.id)+'" data-eb-id="'+esc(b.id)+'" style="color:var(--jx-mint)">'+esc(b.title)+'</a></p>';
    }
    h+=priceHTML(p)+btnHTML(p);
    body.innerHTML=h; modal.hidden=false; document.body.style.overflow='hidden';
    try{ if(location.hash!=='#'+id) history.replaceState(null,'','#'+id) }catch(e){}
    modal.querySelector('.eb-x').focus();
  }
  function close(){
    modal.hidden=true; document.body.style.overflow='';
    try{ history.replaceState(null,'',location.pathname+location.search) }catch(e){}
    if(lastFocus) lastFocus.focus();
  }
  document.addEventListener('click',function(e){
    var o=e.target.closest('[data-eb-id]');
    if(o){e.preventDefault();open(o.getAttribute('data-eb-id'));return}
    if(e.target.closest('[data-eb-close]')) close();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden) close()});
  if(location.hash){
    var id=decodeURIComponent(location.hash.slice(1));
    if(byId[id]) open(id);
    else { var all=document.querySelector('.jx-eb[data-eb-part="all"]');
      if(all&&all.__ebShow&&secs.some(function(x){return x.anchor===id})){ all.__ebShow(id); all.querySelector('.eb-filter').scrollIntoView(); }
      else { var t=document.getElementById(id); if(t) t.scrollIntoView(); } }
  }
}

function boot(){
  if(window.__jxEbBooted) return; window.__jxEbBooted=true;
  // Load a fresh copy of the stylesheet so CSS changes show up without waiting for the browser cache.
  var l=document.createElement('link'); l.rel='stylesheet'; l.href=BASE+'ebooks.css?v='+Math.floor(Date.now()/60000); document.head.appendChild(l);
  fetch(BASE+'products.json?v='+Math.floor(Date.now()/60000))
    .then(function(r){return r.json()}).then(render)
    .catch(function(e){console.error('Ebooks: could not load products.json',e)});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
