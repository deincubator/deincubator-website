/* ===== SITE SETTINGS: edit these two lines only ===== */
var BOOKING_URL = 'https://calendly.com/corporate-deincubator/30min';   // e.g. 'https://calendly.com/deincubator/30min'  (leave '' until you have it)
var GA4_ID = 'G-21TFYM85FC';        // e.g. 'G-XXXXXXXXXX' from Google Analytics      (leave '' to disable analytics)
var FORMSPREE_ID = 'xoedolgl';  // e.g. 'xyzabcd' from formspree.io/f/xyzabcd    (leave '' until you have it)
/* ==================================================== */
document.documentElement.classList.add('js');
(function(){
  // Mobile menu
  var b=document.querySelector('.nav-toggle'), n=document.getElementById('site-nav');
  if(b&&n){
    var fit=function(){ if(!n.classList.contains('open')) return; var h=document.querySelector('.site-header'); var top=h?h.getBoundingClientRect().bottom:0; n.style.maxHeight=Math.max(200,window.innerHeight-top)+'px'; };
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';document.body.classList.toggle('nav-locked',o);if(o){fit();n.scrollTop=0;}else{n.style.maxHeight='';}});
    window.addEventListener('resize',fit);
    n.addEventListener('click',function(e){ if(e.target.closest('a')){n.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='Menu';document.body.classList.remove('nav-locked');n.style.maxHeight='';} });
  }
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

  // Booking links: any element with class "book-call" opens the booking page once BOOKING_URL is set
  var calFrame=document.getElementById('cal-frame');
  if(calFrame&&BOOKING_URL){
    calFrame.src=BOOKING_URL+'?embed_domain='+encodeURIComponent(location.hostname||'deincubator.com')+'&embed_type=Inline';
  }
  document.querySelectorAll('.book-call').forEach(function(a){
    if(!BOOKING_URL) return;
    if(calFrame&&!a.classList.contains('book-ext')){a.href='#book';return;}  // same page: scroll to the inline calendar
    a.href=BOOKING_URL;a.target='_blank';a.rel='noopener';
  });
  document.querySelectorAll('.book-only').forEach(function(el){ if(!BOOKING_URL) el.hidden=true; });

  // Forms: Netlify Forms (works automatically on Netlify). On any other host, falls back to the visitor's email app.
  function encode(fd){var p=[];fd.forEach(function(v,k){p.push(encodeURIComponent(k)+'='+encodeURIComponent(v));});return p.join('&');}
  document.querySelectorAll('form[data-netlify]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var err=f.querySelector('.error'), missing=false;
      f.querySelectorAll('[required]').forEach(function(i){ if(!(i.value||'').trim()) missing=true; });
      if(missing){ if(err){err.textContent='Please fill in the required fields, then send again.';err.hidden=false;} return; }
      if(err) err.hidden=true;
      var btn=f.querySelector('button[type=submit]'); if(btn){btn.disabled=true;btn.textContent='Sending…';}
      var fd=new FormData(f);
      if((fd.get('bot-field')||'').length){ window.location.href='thank-you.html'; return; }  // spam bot
      var req;
      if(FORMSPREE_ID){
        fd.delete('bot-field'); fd.append('_subject','Website: '+(f.getAttribute('data-subject')||'Enquiry')+' ('+(fd.get('name')||'')+')');
        if(fd.get('email')) fd.append('_replyto',fd.get('email'));
        req=fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',headers:{'Accept':'application/json'},body:fd});
      } else {
        req=fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:encode(fd)});
      }
      req.then(function(r){ if(!r.ok) throw 0; track('generate_lead',{form:f.getAttribute('name')}); window.location.href='thank-you.html'; })
        .catch(function(){
          var lines=[]; fd.forEach(function(v,k){ if(k!=='form-name'&&k!=='bot-field'&&v) lines.push(k+': '+v); });
          var subj='Website: '+(f.getAttribute('data-subject')||'Enquiry')+' ('+(fd.get('name')||'')+')';
          window.location.href='mailto:corporate@deincubator.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'));
          if(btn){btn.disabled=false;btn.textContent='Send';}
        });
    });
  });
  var ef=document.getElementById('enquiry');
  // Contact form: pre-select the topic from the link the visitor followed (e.g. contact-us.html#ip-incubation)
  var HASH_TOPICS={'#invest':/Investment/,'#engineering-incubation':/^Engineering incubation/,'#ip-incubation':/^IP incubation/,'#incubation':/Not sure which incubation/,'#board':/^Board, advisory/,'#ems':/^Energy management system/,'#lab':/^R&D or test lab setup/,'#odc':/^Dedicated engineering centre/,'#test':/^Production test/,'#space':/^Space electronics/,'#deeptech':/^Deep-tech engineering/};
  if(ef&&HASH_TOPICS[location.hash]){var s=ef.elements['interest'];for(var k=0;k<s.options.length;k++){if(HASH_TOPICS[location.hash].test(s.options[k].text)){s.selectedIndex=k;break;}}
    var ml=ef.querySelector('#name'); if(ml) setTimeout(function(){ef.scrollIntoView({block:'start'});},50);}

  // Insights topic filter
  var chips=document.querySelectorAll('.chip'), list=document.getElementById('ins-list'), cnt=document.getElementById('ins-count');
  if(chips.length&&list){
    var items=list.querySelectorAll('li');
    chips.forEach(function(c){c.addEventListener('click',function(){
      var f=c.getAttribute('data-f'), n=0;
      chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false');});
      items.forEach(function(li){var show=f==='all'||li.getAttribute('data-topic')===f; li.hidden=!show; if(show)n++;});
      if(cnt) cnt.textContent=n+' articles shown';
    });});
  }

  // WhatsApp: pre-fill the message with the page and topic the visitor came from
  (function(){
    var WA_NUMBER='919900430281';
    var links=document.querySelectorAll('a[href^="https://wa.me/'+WA_NUMBER+'"]');
    if(!links.length) return;
    var file=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
    var topics={
      'index':'General enquiry','about-us':'General enquiry','contact-us':'General enquiry','clients-and-events':'General enquiry',
      'incubation':'Incubation (engineering or IP)','engineering-incubation':'Engineering incubation','ip-incubation':'IP incubation','board-advisory':'Board & executive advisory','ip-health-check':'IP health check',
      'engineering':'Engineering services','embedded-iot-engineering':'Engineering services: embedded & IoT',
      'embedded-security-edge-ai':'Engineering services: embedded security & Edge AI',
      'power-electronics-firmware':'Engineering services: power electronics & energy',
      'energy-management-system':'EMS benchmark and support',
      'lab-setup':'R&D lab setup',
      'dedicated-engineering-centre':'Dedicated engineering centre (ODC)',
      'industrial-automation-hvac':'Engineering services: industrial automation & HVAC',
      'storage-uefi-firmware':'Engineering services: SSD, NVMe & UEFI firmware',
      'quantum-technologies':'Deep-tech due diligence & quantum','academic-research-support':'Academic research support',
      'satellite-iot':'Satellite IoT & CubeSats','invention-disclosures':'Investment & invention disclosures',
      'work-with-us':'Starting a project','case-studies':'A project like your case studies','insights':'Your insights articles'
    };
    var h1=document.querySelector('h1'), pageTitle=(h1?h1.textContent:document.title).replace(/\s+/g,' ').trim();
    var topic=topics[file];
    if(!topic){
      if(/^insight-/.test(file)) topic='Article discussion';
      else if(/^case-study-/.test(file)) topic='A project like this case study';
      else topic='General enquiry';
    }
    if(file==='contact-us'){var ht={'#invest':'Investment','#engineering-incubation':'Engineering incubation','#ip-incubation':'IP incubation','#incubation':'Incubation (not sure which track)','#board':'Board & executive advisory','#ems':'EMS benchmark and support','#lab':'R&D lab setup','#odc':'Dedicated engineering centre (ODC)','#test':'Production test and HIL','#space':'Space electronics','#deeptech':'Deep-tech engineering'}[location.hash]; if(ht) topic=ht;}
    var canon=document.querySelector('link[rel="canonical"]');
    var url=canon?canon.href:location.href.split('#')[0];
    var msg='Hello Rajiv Ranjan, CEO, De Incubator, I found you on your website.\n\n'+
      'Topic: '+topic+'\n'+
      'Page: '+pageTitle+'\n'+
      'Link: '+url+'\n\n'+
      'My enquiry: ';
    links.forEach(function(a){ a.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(msg); });
  })();

  // Analytics (Google Analytics 4), loaded only after the visitor accepts
  function track(ev,p){ if(window.gtag) window.gtag('event',ev,p||{}); }
  function loadGA(){
    if(!GA4_ID||window.gtag) return;
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA4_ID; document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){dataLayer.push(arguments);};
    gtag('js',new Date()); gtag('config',GA4_ID,{anonymize_ip:true});
  }
  function showConsent(){
    if(document.querySelector('.consent')) return;
    var bar=document.createElement('div'); bar.className='consent'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-label','Cookie consent');
    bar.innerHTML='<p>We use analytics cookies to understand which pages help visitors. No advertising cookies. <a href="privacy.html">Privacy notice</a></p><div><button type="button" class="btn" data-c="yes">Accept</button><button type="button" class="btn btn-line" data-c="no">Decline</button></div>';
    document.body.appendChild(bar); document.body.classList.add('consent-open');
    bar.addEventListener('click',function(e){var v=e.target.getAttribute('data-c'); if(!v) return; var was=null; try{was=localStorage.getItem('di-consent');localStorage.setItem('di-consent',v);}catch(x){} bar.remove(); document.body.classList.remove('consent-open'); if(v==='yes') loadGA(); else if(was==='yes') location.reload();});
  }
  if(GA4_ID){
    var c=null; try{c=localStorage.getItem('di-consent');}catch(e){}
    if(c==='yes') loadGA();
    else if(c!=='no') showConsent();
  }
  // Footer "Cookie settings": let visitors change their analytics choice at any time
  document.querySelectorAll('.cookie-settings').forEach(function(a){
    if(!GA4_ID){a.hidden=true;return;}
    a.addEventListener('click',function(e){e.preventDefault(); showConsent();});
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var h=a.getAttribute('href')||'';
    if(/\.pdf$/.test(h)) track('file_download',{file:h});
    else if(/^mailto:|^tel:|wa\.me/.test(h)) track('contact_click',{href:h});
    else if(a.classList.contains('book-call')) track('book_call_click',{page:location.pathname.split('/').pop()||'index.html',link_text:(a.textContent||'').trim().slice(0,60)});
  });
  // Calendly inline calendar: record when a visitor picks a time and when a booking is completed
  window.addEventListener('message',function(e){
    if(!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin)||!e.data||typeof e.data.event!=='string') return;
    if(e.data.event==='calendly.date_and_time_selected') track('book_call_time_selected');
    else if(e.data.event==='calendly.event_scheduled') track('book_call_scheduled');
  });
})();
