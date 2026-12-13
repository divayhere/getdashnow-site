(function(){
  document.documentElement.classList.add('js');
  setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});},1500);
  var nav=document.querySelector('.nav');
  function onScroll(){if(nav)nav.classList.toggle('scrolled',window.scrollY>8);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';if(io)io.observe(el);else el.classList.add('in');});

  var box=document.getElementById('marquee');if(!box)return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rows=[].slice.call(box.querySelectorAll('.row')).map(function(r,i){
    var t=r.querySelector('.track');t.innerHTML+=t.innerHTML;t.innerHTML+=t.innerHTML;
    return{t:t,dir:parseFloat(r.getAttribute('data-dir'))||1,x:0,speed:0.35+i*0.08};
  });
  var BASE=reduce?0.15:0.6, target=BASE, vel=BASE, hover=false;
  function setFromX(clientX){var w=window.innerWidth||1;var n=(clientX/w)*2-1;target=n*4.2;if(Math.abs(target)<0.25)target=n<0?-0.25:0.25;}
  box.addEventListener('mousemove',function(e){hover=true;setFromX(e.clientX);});
  window.addEventListener('mousemove',function(e){if(!hover)target=BASE+((e.clientX/(window.innerWidth||1))-0.5)*1.6;});
  box.addEventListener('mouseleave',function(){hover=false;target=BASE;});
  var last=performance.now();
  function tick(now){var dt=Math.min(48,now-last)/16.67;last=now;vel+=(target-vel)*0.06*dt;
    rows.forEach(function(r){var half=r.t.scrollWidth/2;if(!half)return;r.x-=vel*r.dir*r.speed*2*dt;
      if(r.x<=-half)r.x+=half;if(r.x>0)r.x-=half;r.t.style.transform='translate3d('+r.x+'px,0,0)';});
    requestAnimationFrame(tick);}
  rows.forEach(function(r,i){r.x=-(r.t.scrollWidth/4)*(i%2);});
  requestAnimationFrame(tick);
})();

(function(){
  var dlg=document.getElementById('connector-modal');if(!dlg)return;
  var form=dlg.querySelector('form'),done=dlg.querySelector('.m-done');
  function reset(){form.reset();form.hidden=false;done.hidden=true;var er=form.querySelector('.m-err');if(er){er.hidden=true;er.textContent='';}var b=form.querySelector('button[type=submit]');if(b){b.disabled=false;b.textContent='Send request';}}
  function open(e){if(e)e.preventDefault();reset();if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');var f=form.querySelector('input');if(f)f.focus();}
  function close(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');reset();}
  document.querySelectorAll('[data-open-connector]').forEach(function(b){b.addEventListener('click',open);});
  dlg.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',close);});
  dlg.addEventListener('click',function(e){if(e.target===dlg)close();});
  dlg.addEventListener('cancel',function(e){e.preventDefault();close();});
  var ENDPOINT='https://dash-divay-staging.fly.dev/public/connector-requests';
  var btn=form.querySelector('button[type=submit]'),err=form.querySelector('.m-err'),label=btn?btn.textContent:'Send request';
  function setErr(msg){if(!err)return;err.textContent=msg||'';err.hidden=!msg;}
  function busy(on){if(!btn)return;btn.disabled=on;btn.textContent=on?'Sending...':label;}
  form.addEventListener('submit',function(e){
    e.preventDefault();setErr('');
    if(!form.checkValidity()){form.reportValidity();return;}
    var body={name:form.querySelector('[name=name]').value.trim(),work_email:form.querySelector('[name=email]').value.trim(),organization:form.querySelector('[name=organization]').value.trim()};
    var fail='Could not send your request right now. Please try again or email hello@getdashnow.com.';
    busy(true);
    fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){
      if(!r.ok)throw new Error('status '+r.status);
      busy(false);form.hidden=true;done.hidden=false;var c=done.querySelector('button');if(c)c.focus();
    }).catch(function(){busy(false);setErr(fail);});
  });
})();

