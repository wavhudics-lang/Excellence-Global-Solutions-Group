(function(){
"use strict";
var mqMobile = window.matchMedia('(max-width:940px)');

/* ---------- hero slider ---------- */
var s=[].slice.call(document.querySelectorAll('.slide')),
    d=[].slice.call(document.querySelectorAll('.dots button')),i=0,t;
function go(n){if(!s.length)return;i=(n+s.length)%s.length;
  s.forEach(function(e,k){e.classList.toggle('on',k===i)});
  d.forEach(function(e,k){e.setAttribute('aria-current',k===i ? 'true':'false')});}
d.forEach(function(b,k){b.addEventListener('click',function(){go(k);reset()})});
function reset(){clearInterval(t);
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    t=setInterval(function(){go(i+1)},6500);}
reset();
var hv=document.querySelector('.hero'),x0=null;
if(hv){
  hv.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  hv.addEventListener('touchend',function(e){if(x0===null)return;
    var dx=e.changedTouches[0].clientX-x0;
    if(Math.abs(dx)>50){go(i+(dx<0?1:-1));reset()}x0=null},{passive:true});
  hv.addEventListener('mouseenter',function(){clearInterval(t)});
  hv.addEventListener('mouseleave',reset);
  document.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){go(i+1);reset()}
    if(e.key==='ArrowLeft'){go(i-1);reset()}});
}

/* ---------- mobile nav ---------- */
document.querySelectorAll('nav li>button').forEach(function(b){
  b.setAttribute('type','button');
  if(!b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded','false');
  b.addEventListener('click',function(){
    if(!mqMobile.matches)return;
    var li=b.parentNode,o=!li.classList.contains('open');
    li.parentNode.querySelectorAll('li.open').forEach(function(o2){
      if(o2!==li){o2.classList.remove('open');
        var ob=o2.querySelector('button');if(ob)ob.setAttribute('aria-expanded','false')}});
    li.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))})});
var bg=document.querySelector('.burger'),nv=document.getElementById('nav');
function closeNav(){if(!nv)return;nv.classList.remove('open');if(bg)bg.setAttribute('aria-expanded','false');document.body.style.overflow='';}
if(bg&&nv){
  bg.addEventListener('click',function(){
    var o=nv.classList.toggle('open');
    bg.setAttribute('aria-expanded',String(o));
    bg.setAttribute('aria-label',o?'Close menu':'Open menu');
    document.body.style.overflow=o&&mqMobile.matches?'hidden':'';
    if(o){var f=nv.querySelector('a,button');if(f&&mqMobile.matches)f.focus()}});
  nv.addEventListener('click',function(e){if(e.target.tagName==='A')closeNav()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
  document.addEventListener('click',function(e){
    if(nv.classList.contains('open')&&!nv.contains(e.target)&&e.target!==bg&&!bg.contains(e.target))closeNav()});
  window.addEventListener('resize',function(){if(!mqMobile.matches)closeNav()});
}

/* ---------- current page in nav ---------- */
var pg=document.body.getAttribute('data-page');
if(pg){document.querySelectorAll('nav a[data-page="'+pg+'"]').forEach(function(a){a.classList.add('current');a.setAttribute('aria-current','page')});
  document.querySelectorAll('nav .dd a[href^="'+pg+'.html"]').forEach(function(a){
    var b=a.closest('li').querySelector('button');if(b)b.classList.add('current')});}

/* ---------- footer year ---------- */
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

/* ---------- scrollspy ---------- */
var links=[].slice.call(document.querySelectorAll('nav a[href^="#"]'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
if('IntersectionObserver' in window&&secs.length){
  var obs=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){
        links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id)})}});
  },{rootMargin:'-40% 0px -55% 0px'});
  secs.forEach(function(x){obs.observe(x)});
}

/* ---------- back to top ---------- */
var top=document.getElementById('toTop');
if(top){
  window.addEventListener('scroll',function(){
    top.hidden=window.scrollY<600},{passive:true});
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
}

/* ---------- FAQ: single-open accordion ---------- */
document.querySelectorAll('.faq details').forEach(function(dt){
  dt.addEventListener('toggle',function(){
    if(dt.open)document.querySelectorAll('.faq details').forEach(function(o){if(o!==dt)o.open=false})});
});

/* ---------- quote form ---------- */
var form=document.getElementById('quote-form');
if(form){
  var err=document.getElementById('form-err'),ok=document.getElementById('form-ok');
  try{
    var saved=JSON.parse(localStorage.getItem('egs-quote')||'{}');
    ['name','phone','email','service','message'].forEach(function(n){
      if(saved[n]&&form.elements[n])form.elements[n].value=saved[n]});
  }catch(e){}
  function vals(){return{
    name:form.elements['name'].value.trim(),
    phone:form.elements['phone'].value.trim(),
    email:form.elements['email'].value.trim(),
    service:form.elements['service'].value,
    message:form.elements['message'].value.trim()};}
  function valid(v){
    ['name','phone','service','message'].forEach(function(n){
      var el=form.elements[n];if(el)el.classList.remove('invalid')});
    if(err)err.hidden=true;
    if(!v.name){return['Please enter your full name.', 'name']}
    if(!v.phone||v.phone.replace(/\D/g,'').length<9){return['Please enter a valid phone / WhatsApp number.', 'phone']}
    if(v.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)){return['Please enter a valid email address (or leave it blank).', 'email']}
    if(!v.service){return['Please select a service.', 'service']}
    if(!v.message||v.message.length<10){return['Please describe your project (at least 10 characters).', 'message']}
    return null;}
  function body(v){
    return 'Name: '+v.name+'\nPhone: '+v.phone+'\nEmail: '+(v.email||'-')+'\nService: '+v.service+'\n\nDetails:\n'+v.message;}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var v=vals(),bad=valid(v);
    if(bad){if(err){err.textContent=bad[0];err.hidden=false}
      var f=form.elements[bad[1]];if(f){f.classList.add('invalid');f.focus()}return}
    try{localStorage.setItem('egs-quote',JSON.stringify(v))}catch(e2){}
    if(ok){ok.textContent='Thank you, '+v.name.split(' ')[0]+'. Your email app will open — press Send to deliver your enquiry. We will call you back on '+v.phone+'.';ok.hidden=false}
    form.scrollIntoView({behavior:'smooth',block:'center'});
    window.location.href='mailto:Excellenceglobalsolutions1@gmail.com?subject='+encodeURIComponent('RFQ: '+v.service+' — '+v.name)+'&body='+encodeURIComponent(body(v));
  });
  var wa=document.getElementById('wa-send');
  if(wa)wa.addEventListener('click',function(){
    var v=vals(),bad=valid(v);
    if(bad){if(err){err.textContent=bad[0];err.hidden=false}
      var f=form.elements[bad[1]];if(f){f.classList.add('invalid');f.focus()}return}
    window.open('https://wa.me/27813541936?text='+encodeURIComponent('Hello Excellence Global Solutions Group,\n\n'+body(v)),'_blank','noopener');
  });
}

/* ---------- careers: role cards + adaptive application form ---------- */
var cform=document.getElementById('career-form');
if(cform){
  var ROLES={
    graduates:{title:'Graduates & Internships',positions:['Graduate Engineer-in-Training','Experiential / WIL Internship','Artisan Learnership','Vacation Work','Admin / Finance Intern','Other']},
    engineers:{title:'Engineers & Technical',positions:['Mechanical Engineer','Project Engineer','Maintenance Engineer','Draughtsperson','Planner','Project Manager','Other']},
    trades:{title:'Artisans & Trades',positions:['Boilermaker','Coded Welder','Fabricator','Fitter & Turner','Millwright','Rigger','Other']},
    lab:{title:'Laboratory & Quality',positions:['Laboratory Technician','QC Inspector','NDT Technician','Metallurgy Assistant','Other']},
    safety:{title:'Safety & Site Operations',positions:['Safety Officer','SHEQ Coordinator','Driver / Operator','General Worker','Other']},
    office:{title:'Office & Administration',positions:['Administrator','Procurement Clerk','Bookkeeper','Receptionist','Other']},
    general:{title:'Open Application',positions:['Engineering','Artisan / Trade','Laboratory / Quality','Safety / Site','Office / Administration','Other']}
  };
  var cerr=document.getElementById('career-err'),cok=document.getElementById('career-ok'),
      cempty=document.getElementById('apply-empty'),ctitle=document.getElementById('apply-title'),
      cpos=cform.elements['position'],ccheck=cform.querySelector('.check'),crole=null;
  function choose(key){
    var r=ROLES[key];if(!r)return;crole=key;
    ctitle.textContent=r.title;
    cpos.innerHTML='<option value="">Select a position…</option>'+r.positions.map(function(p){return '<option>'+p.replace(/&/g,'&amp;')+'</option>'}).join('');
    cform.querySelectorAll('[data-cats]').forEach(function(w){
      var on=w.getAttribute('data-cats').split(' ').indexOf(key)>-1;
      w.hidden=!on;w.querySelectorAll('input,select,textarea').forEach(function(el){el.disabled=!on});
    });
    document.querySelectorAll('.role').forEach(function(c){c.classList.toggle('on',c.id==='role-'+key)});
    if(cerr)cerr.hidden=true;if(cok)cok.hidden=true;
    cempty.hidden=true;cform.hidden=false;
    cform.scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(function(){cform.elements['name'].focus({preventScroll:true})},400);
  }
  document.querySelectorAll('[data-apply]').forEach(function(b){
    b.addEventListener('click',function(){choose(b.getAttribute('data-apply'))});
  });
  document.querySelectorAll('#apply-change,#apply-empty a').forEach(function(a){
    a.addEventListener('click',function(e){e.preventDefault();document.getElementById('opportunities').scrollIntoView({behavior:'smooth'})});
  });
  /* the fields shown for the chosen role, in form order */
  function active(){return [].filter.call(cform.elements,function(el){return el.name&&!el.disabled&&el.type!=='submit'&&el.type!=='button'})}
  function label(el){var l=cform.querySelector('label[for="'+el.id+'"]');return l?l.textContent.replace(/\s*\*$/,''):el.name}
  function cvalid(){
    active().forEach(function(el){el.classList.remove('invalid')});ccheck.classList.remove('invalid');
    if(cerr)cerr.hidden=true;
    var fields=active();
    for(var i=0;i<fields.length;i++){
      var el=fields[i],v=el.type==='checkbox'?el.checked:el.value.trim(),bad=false;
      if(el.required&&!v)bad=true;
      else if(el.name==='phone'&&v.replace(/\D/g,'').length<9)bad=true;
      else if(el.type==='email'&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))bad=true;
      else if(el.name==='message'&&v.length<10)bad=true;
      if(bad){if(el.type==='checkbox')ccheck.classList.add('invalid');return el}
    }
    return null;}
  function cfail(el){if(cerr){cerr.textContent=el.getAttribute('data-msg');cerr.hidden=false}
    el.classList.add('invalid');el.focus()}
  function cbody(){
    var lines=['Opportunity: '+ROLES[crole].title],about='';
    active().forEach(function(el){
      if(el.type==='checkbox')return;
      if(el.name==='message'){about=el.value.trim();return}
      lines.push(label(el)+': '+(el.value.trim()||'-'));
    });
    return lines.join('\n')+'\n\nAbout me:\n'+about;}
  cform.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=cvalid();if(bad)return cfail(bad);
    var name=cform.elements['name'].value.trim(),pos=cpos.value;
    if(cok){cok.textContent='Thank you, '+name.split(' ')[0]+'. Your email app will open — attach your CV and press Send to deliver your application.';cok.hidden=false}
    cform.scrollIntoView({behavior:'smooth',block:'center'});
    window.location.href='mailto:Excellenceglobalsolutions1@gmail.com?subject='+encodeURIComponent('Job Application: '+pos+' ('+ROLES[crole].title+') — '+name)+'&body='+encodeURIComponent(cbody()+'\n\n[Please attach your CV]');
  });
  document.getElementById('career-wa').addEventListener('click',function(){
    var bad=cvalid();if(bad)return cfail(bad);
    window.open('https://wa.me/27813541936?text='+encodeURIComponent('Hello Excellence Global Solutions Group, I would like to apply.\n\n'+cbody()),'_blank','noopener');
  });
}
})();
