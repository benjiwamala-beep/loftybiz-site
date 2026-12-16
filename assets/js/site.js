/* LoftyBiz site v1.2: nav, downloads filter, honest forms (endpoint or mailto). No tracking. */
(function(){
  var es=(document.documentElement.lang||'en').indexOf('es')===0;
  var T=es?{nc:'Este formulario todavía no está conectado. Escríbenos al correo de esta página.',subj:'Mensaje desde loftybiz.net',name:'Nombre',email:'Correo',biz:'Negocio',topic:'Tema'}
          :{nc:'This form is not connected yet. Please email us at the address on this page.',subj:'Message from loftybiz.net',name:'Name',email:'Email',biz:'Business',topic:'Topic'};
  var b=document.querySelector('.navbtn'),m=document.getElementById('mnav');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
  var lib=document.getElementById('lib');
  if(lib){
    var q=document.getElementById('q'),btns=document.querySelectorAll('.filters button'),items=lib.querySelectorAll('.dl'),cnt=document.getElementById('cnt'),empty=document.getElementById('empty'),cat='all';
    var one=cnt.getAttribute('data-one')||'free tool',many=cnt.getAttribute('data-many')||'free tools';
    var norm=function(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();};
    var apply=function(){var t=norm(q.value),n=0;
      items.forEach(function(el){var ok=(cat==='all'||el.dataset.cat===cat||(cat==='ready'&&el.dataset.ready==='1'))&&(!t||norm(el.dataset.s).indexOf(t)>-1);el.hidden=!ok;if(ok)n++;});
      cnt.textContent=n+' '+(n===1?one:many);empty.style.display=n?'none':'block';};
    btns.forEach(function(x){x.addEventListener('click',function(){btns.forEach(function(y){y.setAttribute('aria-pressed','false');});x.setAttribute('aria-pressed','true');cat=x.dataset.cat;apply();});});
    q.addEventListener('input',apply);
    var h=new URLSearchParams(location.search).get('q');if(h){q.value=h;}
    apply();
    var goLesson=function(){var mm=/^#(\d{1,3})$/.exec(location.hash||'');if(!mm)return;var id=('00'+mm[1]).slice(-3);
      for(var i=0;i<items.length;i++){if(items[i].id===id){location.replace(items[i].getAttribute('href'));return;}}};
    goLesson();window.addEventListener('hashchange',goLesson);
  }
  document.querySelectorAll('form[data-endpoint]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();var msg=f.querySelector('.form-msg'),ep=f.getAttribute('data-endpoint'),to=f.getAttribute('data-mailto');
      var hp=f.querySelector('.hp input');if(hp&&hp.value){return;}
      if(!f.checkValidity()){f.reportValidity();return;}
      var fd=new FormData(f);
      if(!ep){
        if(!to){msg.className='form-msg show warn';msg.textContent=T.nc;return;}
        var sel=f.querySelector('select'),topic=sel?sel.options[sel.selectedIndex].text:'';
        var body=T.name+': '+(fd.get('name')||'')+'\n'+T.email+': '+(fd.get('email')||'')+'\n'+(fd.get('business')?T.biz+': '+fd.get('business')+'\n':'')+(topic?T.topic+': '+topic+'\n':'')+'\n'+(fd.get('message')||'');
        location.href='mailto:'+to+'?subject='+encodeURIComponent(T.subj+(topic?' - '+topic:''))+'&body='+encodeURIComponent(body);
        msg.className='form-msg show ok';msg.textContent=f.getAttribute('data-mailto-ok')||'';return;
      }
      fetch(ep,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
        if(!r.ok)throw 0;msg.className='form-msg show ok';msg.textContent=f.getAttribute('data-ok')||'';f.reset();
      }).catch(function(){msg.className='form-msg show warn';msg.textContent=f.getAttribute('data-fail')||'';});
    });
  });
  var tp=new URLSearchParams(location.search).get('topic'),sel=document.getElementById('topic');
  if(tp&&sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===tp){sel.selectedIndex=i;}}}
})();
