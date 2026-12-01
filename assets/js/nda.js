/* ===== NDA SETTINGS: edit these lines only ===== */
// Formspree form whose target email is rajiv@deincubator.com (create a separate form called "NDA").
// Leave '' until it exists: signed NDAs then open an email to NDA_EMAIL instead.
var NDA_FORMSPREE_ID = 'xoedopar';
var NDA_EMAIL = 'rajiv@deincubator.com';
var NDA_VERSION = 'DI-NDA v2.0 (December 2026)';
/* =============================================== */
(function(){
  var form=document.getElementById('nda-form'); if(!form) return;
  var out=document.getElementById('nda-text'), sigBox=document.getElementById('sig-pad');
  var signed=null; // set once the client signs

  function v(n){ var e=form.elements[n]; if(!e) return ''; if(e.type==='checkbox') return e.checked; if(e.length&&e[0]&&e[0].type==='radio'){for(var i=0;i<e.length;i++) if(e[i].checked) return e[i].value; return '';} return (e.value||'').trim(); }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function f(val,label){ return val ? '<b class="fill">'+esc(val)+'</b>' : '<span class="blank">['+label+']</span>'; }

  var CO='DE Incubator Pte. Ltd.';
  var CO_PARTY='<b>DE Incubator Pte. Ltd.</b> (ACRA Reg. No. 201927027H), a company incorporated in Singapore whose principal business address is at 10 Anson Road, #10-11, International Plaza, Singapore 079903 (hereinafter called the “Company”, which expression shall include its successors and assigns) of the first part;';

  function fmtSGT(d){
    var o={timeZone:'Asia/Singapore',weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false};
    return new Intl.DateTimeFormat('en-GB',o).format(d)+' (Singapore time, UTC+8)';
  }

  function build(){
    var mutual=v('direction')==='mutual', ip=v('ip_clauses'), law=v('law')||'singapore', indiv=v('client_type')==='individual';
    var name=v('client_name'), reg=v('client_reg'), ctry=v('client_country'), addr=v('client_address');
    var purpose=v('purpose');
    var clientDesc = indiv
      ? f(name,'Client full name')+', an individual residing at '+f(addr,'residential address')
      : f(name,'Client legal name')+(reg?' (Registration No. '+esc(reg)+')':'')+', a company incorporated in '+f(ctry,'country of incorporation')+' whose principal business address is at '+f(addr,'business address');
    var CLIENT_PARTY=clientDesc+' (hereinafter called the “Client”, which expression shall include its successors and permitted assigns) of the second part.';
    var when = signed ? '<b class="fill">'+esc(signed.whenSGT)+'</b>' : '<span class="blank">[date and time set automatically when the Client signs]</span>';
    var roles = mutual
      ? 'Each Party may disclose Confidential Information to the other Party. A Party disclosing Confidential Information is referred to as the “Discloser”, and a Party receiving it as the “Recipient”.'
      : 'The Client (the “Discloser”) may disclose Confidential Information to the Company (the “Recipient”).';
    var s=[], n=0;
    function cl(title,body){ n++; s.push('<h3>'+n+'. '+title+'</h3>'+body); }

    s.push('<h2 class="nda-title">Non-Disclosure Agreement</h2>');
    s.push('<p class="nda-sub">'+(mutual?'Mutual':'One-way')+(ip?' · with patent and IP engagement terms':'')+' · '+esc(NDA_VERSION)+'</p>');
    s.push('<p>This Non-Disclosure Agreement (the “Agreement”) is made and executed on '+when+' (the “Effective Date”) by and between:</p>');
    s.push('<p>'+CO_PARTY+'</p><p class="and">and</p><p>'+CLIENT_PARTY+'</p>');
    s.push('<p>The Company and the Client are each referred to as a “Party” and together as the “Parties”. '+roles+'</p>');

    var p='<p>The Parties wish to exchange information for the purpose of internal discussions concerning, and evaluation of, a potential business relationship between them and, should that relationship be established, for exchanges of information in furtherance of it'+(purpose?', in particular in relation to: '+f(purpose,'')+'':'')+' (the “Authorized Purpose”).</p>';
    if(ip) p+='<p>Without limiting the above, the Authorized Purpose includes enabling the Company to provide services relating to the research, analysis, drafting, filing, prosecution and assertion of one or more patent applications and other intellectual property on behalf of the Client. Such work may involve the disclosure of potentially patentable concepts, inventions, trade secrets or proprietary methodologies.</p>';
    p+='<p>Nothing in this Agreement shall (i) oblige either Party to disclose any information to the other Party; (ii) oblige either Party to buy, sell or license any products, services or technology from or to the other Party, or to enter into any other agreement; or (iii) preclude either Party from pursuing any business opportunity with any third party. Subject to the obligations of this Agreement, neither Party is precluded from independently developing any product, service or technology.</p>';
    cl('Purpose',p);

    var c='<p>“Confidential Information” means any and all proprietary or confidential data and information that the Discloser discloses to the Recipient, directly or indirectly, whether in writing or other tangible form, or orally, visually, electronically or in other intangible form, including without limitation data and information relating to products and roadmaps, marketing plans, strategies, business plans, finances and prices, customers, suppliers, vendors, business partners, services, software, hardware, research and development, methods, techniques, drawings, designs, specifications, know-how, ideas, inventions (patentable or otherwise) and patents';
    if(ip) c+=', and in particular: potentially patentable ideas, inventions, designs, methodologies and innovations; research data, technical specifications, product designs, circuit layouts, integrated circuit layout designs, software algorithms and source code; proprietary, licensed, custom and enterprise software; and proprietary or customised intellectual property (IP) cores of any kind, whether soft, firm or hard, including processor, memory, interface, multimedia, security and cryptographic, and AI and machine-learning cores';
    c+=', which:</p><p>(a) is marked “confidential”, “proprietary” or similar when disclosed; or (b) is unmarked (for example, disclosed orally) but treated as confidential at the time of disclosure and summarised and described as confidential in writing delivered to the Recipient within thirty (30) days of disclosure; or (c) a reasonable person would recognise as confidential or proprietary, considering the nature of the information and the circumstances of disclosure.</p>';
    cl('Confidential Information',c);

    cl('Affiliates','<p>“Affiliate” means, with respect to a Party, any corporation or other legal entity that now or hereafter Controls, is Controlled by, or is under common Control with that Party, where “Control” means the direct or indirect ownership of more than fifty per cent (50%) of the shares or similar interests entitled to vote for the election of directors or other persons performing similar functions. An entity is an Affiliate only while such Control exists. Each Party shall be liable for any failure of its Affiliates to comply with this Agreement as if such failure were its own act or omission.</p>');

    cl('Obligations of the Recipient','<p>For a period of three (3) years from the date of each disclosure, the Recipient shall:</p><p>(i) not use the Discloser’s Confidential Information for any purpose other than the Authorized Purpose;<br>(ii) maintain the Discloser’s Confidential Information in strict confidence, and implement reasonable, industry-standard security measures to prevent unauthorised access or disclosure; and<br>(iii) not disclose the Discloser’s Confidential Information to any third party, except to its and its Affiliates’ employees, officers, professional advisers, agents or subcontractors who (A) have a legitimate need to know it to accomplish the Authorized Purpose, and (B) are bound by obligations of confidentiality no less protective of the Discloser than those in this Agreement.</p><p>The Recipient shall protect the Discloser’s Confidential Information using the same degree of care it uses to protect its own confidential information of a like nature, and in no event less than a reasonable degree of care.</p>');

    cl('Exclusions','<p>The Recipient’s obligations under this Agreement shall not apply to any data or information that the Recipient can show: (a) was lawfully possessed or known by the Recipient before receipt from the Discloser, without restriction on use or disclosure; (b) is or becomes publicly available through no act or omission of the Recipient; (c) is lawfully furnished to the Recipient by a third party, after receipt from the Discloser, without restriction on use or disclosure; or (d) is independently developed by the Recipient without use of or reference to the Discloser’s Confidential Information.</p><p>A disclosure required by law or by any judicial or governmental proceeding shall not be a breach of this Agreement, provided that the Recipient, where legally permitted, promptly notifies the Discloser so that the Discloser may contest the disclosure or seek a protective remedy, and discloses only what is legally required.</p>');

    cl('As-Is Disclosures','<p>'+(mutual?'Each Discloser':'The Discloser')+', and any person authorised to disclose for or on its behalf (including any group of joint inventors), warrants that it has the right to disclose the Confidential Information it provides. Except for that warranty, no other warranties are made, whether express, implied or statutory, and all Confidential Information is provided “as is” and “with all faults”. No responsibility or liability is accepted by, or shall be imposed on, the Discloser regarding the accuracy, completeness or suitability of its Confidential Information.</p>');

    cl('Ownership; No Licences','<p>The Discloser’s Confidential Information, and all copies of it, remain the exclusive property of the Discloser. No licence or other right is granted or conferred under this Agreement, expressly or by implication, under any patent, copyright, trade secret, trademark, mask work, layout design or other intellectual property right.</p>');

    if(ip){
      cl('Intellectual Property and the Company’s Retained Rights','<p>(a) <b>Client IP.</b> All rights, title and interest in the Confidential Information disclosed by the Client remain with the Client.</p><p>(b) <b>Company IP.</b> Any intellectual property developed by the Company independently and without use of the Client’s Confidential Information remains the sole property of the Company, unless otherwise agreed in writing.</p><p>(c) <b>Categories of IP.</b> For clarity: “Background IP” is intellectual property owned by a Party before a project or collaboration begins, and remains with that Party; “Foreground IP” is new intellectual property created as a direct result of a project. Unless the Parties agree otherwise in a written engagement agreement, Foreground IP belongs to the Party that creates it, and Foreground IP created jointly by both Parties is owned jointly; “Sideground IP” is intellectual property developed during a project but outside its objectives, and belongs to the Party that develops it; and “Postground IP” is intellectual property developed after a project ends, and belongs to the Party that develops it, subject to any rights in Foreground IP agreed in writing.</p><p>(d) <b>Retained know-how.</b> The Company may use the general knowledge, skills, methodologies and experience it gains in the course of an engagement, provided that it does not disclose the Client’s Confidential Information.</p><p>(e) <b>Freedom to work.</b> The Company is not restricted from working with other clients, including competitors of the Client, unless expressly agreed in a separate written non-compete agreement.</p><p>(f) <b>Limitation of liability.</b> Neither Party shall be liable for any indirect, incidental or consequential damages arising out of this Agreement. Neither Party shall be liable for an inadvertent disclosure made in good faith where it had taken reasonable measures to protect confidentiality and promptly notifies the other Party on becoming aware of it.</p>');
    }

    cl('Term; Termination; Return of Information','<p>This Agreement is effective from the Effective Date for three (3) years. Either Party may terminate it for any or no reason on thirty (30) days’ written notice to the other Party.</p><p>On written request, the Recipient shall return or, at the Discloser’s option, destroy all copies of the Discloser’s Confidential Information and certify in writing that it has done so, except that the Recipient may keep one archival copy, and any records it is required to keep for professional, regulatory or legal compliance, subject to the confidentiality obligations of this Agreement.</p><p>The right to use Confidential Information for the Authorized Purpose ends when this Agreement ends. All other rights and obligations survive termination for Confidential Information disclosed before termination, for the period set out in Clause 4.</p>');

    cl('Remedies','<p>The Recipient acknowledges that a breach of this Agreement may cause the Discloser irreparable harm that is difficult to measure, and that the Discloser shall be entitled to seek equitable relief, including an injunction, in addition to any other remedy available. Where the Discloser seeks an injunction, the Recipient waives any requirement for the posting of a bond or other security, to the extent permitted by law.</p>');

    var g = law==='india'
      ? '<p>This Agreement shall be governed by and construed in accordance with the laws of the Republic of India, without regard to its conflict-of-laws principles. The Parties shall first try to resolve any dispute arising out of or in connection with this Agreement by good-faith negotiation. Any dispute not resolved within thirty (30) days shall be referred to and finally resolved by arbitration in Bengaluru, India, under the Arbitration and Conciliation Act, 1996, by a sole arbitrator, in English. Subject to the foregoing, the courts of Bengaluru, India, shall have exclusive jurisdiction.</p>'
      : '<p>This Agreement shall be governed by and construed in accordance with the laws of the Republic of Singapore, without regard to its conflict-of-laws principles. The Parties shall first try to resolve any dispute arising out of or in connection with this Agreement by good-faith negotiation. Any dispute not resolved within thirty (30) days shall be referred to and finally resolved by arbitration administered by the Singapore International Arbitration Centre (SIAC) in accordance with the Arbitration Rules of the SIAC for the time being in force. The seat of arbitration shall be Singapore, the tribunal shall consist of one arbitrator, and the language shall be English.</p>';
    g+='<p>Nothing in this Clause prevents either Party from seeking urgent injunctive or other equitable relief, or from enforcing its or its Affiliates’ intellectual property rights, in any court or similar body of competent jurisdiction. Each Party shall comply with all applicable export and import control laws and regulations, and shall not export or re-export the other Party’s Confidential Information without obtaining all required government licences, approvals or waivers.</p>';
    cl('Governing Law; Disputes; Export Control',g);

    cl('General','<p>(a) Nothing in this Agreement creates a joint venture, partnership, or principal and agent relationship between the Parties. (b) Neither Party shall assign or transfer any of its rights or obligations under this Agreement without the prior written consent of the other Party, except to a successor to all or substantially all of the assets of the assigning Party that expressly assumes in writing the assigning Party’s obligations; any other attempted assignment is void. Subject to this, this Agreement binds and benefits the Parties and their respective successors and permitted assigns. (c) Notices shall be in writing and are deemed delivered on hand delivery, on receipt if sent by internationally recognised courier or registered post, or on transmission if sent by email to the address given by the receiving Party, to the addresses set out above or as notified from time to time. (d) A failure or delay in exercising any right is not a waiver of it, and a waiver of one right does not waive any other. No waiver, alteration or amendment of this Agreement is effective unless in writing and signed by both Parties. (e) If any provision of this Agreement is held invalid, illegal or unenforceable, it shall be deemed amended to the minimum extent necessary to achieve the Parties’ intent lawfully or, if that is not possible, deleted, without affecting the remaining provisions. (f) This Agreement constitutes the entire agreement between the Parties regarding its subject matter and supersedes all prior agreements, understandings and communications, oral or written, on that subject matter. (g) This Agreement may be executed in counterparts and exchanged electronically, each of which is deemed an original and all of which together constitute one instrument.</p>');

    cl('Electronic Signature','<p>The Parties agree that this Agreement may be signed electronically. Each Party intends its electronic signature, together with the record of the date and time of signing, to have the same legal effect as a handwritten signature, to the fullest extent permitted by applicable law. This Agreement takes effect on the Effective Date on signature by the Client and is countersigned by the Company.</p>');

    s.push('<p class="witness"><b>IN WITNESS WHEREOF</b>, the Parties have caused this Agreement to be executed by their duly authorised representatives.</p>');
    var sig = signed ? '<img src="'+signed.sig+'" alt="Signature of '+esc(signed.signer)+'" class="sig-img">' : '<span class="blank">[signature]</span>';
    s.push('<table class="sig-table"><tr><th>For and on behalf of the Client'+(mutual?'':' (Discloser)')+'</th><th>For and on behalf of the Company'+(mutual?'':' (Recipient)')+'</th></tr>'+
      '<tr><td>'+f(indiv?name:v('client_name'),'Client name')+'</td><td><b>'+CO+'</b></td></tr>'+
      '<tr><td>Name: '+f(v('signer_name'),'signatory name')+'</td><td>Name: Rajiv Ranjan</td></tr>'+
      '<tr><td>Title: '+f(indiv?'Individual':v('signer_title'),'signatory title')+'</td><td>Title: Chief Executive Officer</td></tr>'+
      '<tr><td>Signature: '+sig+'</td><td>Signature: <span class="blank">[countersignature pending]</span></td></tr>'+
      '<tr><td>Date and time: '+when+'</td><td>Date: <span class="blank">[on countersignature]</span></td></tr></table>');
    if(signed) s.push('<p class="nda-ref">Reference '+esc(signed.ref)+' · Document fingerprint (SHA-256) '+esc(signed.hash)+'</p>');
    out.innerHTML=s.join('\n');
  }

  // Show/hide company-only fields
  function toggle(){
    var indiv=v('client_type')==='individual';
    form.querySelectorAll('.co-only').forEach(function(e){ e.hidden=indiv; e.querySelectorAll('input').forEach(function(i){ i.required=!indiv && i.hasAttribute('data-req'); }); });
    var al=document.getElementById('addr-label'); if(al) al.textContent=indiv?'Residential address':'Registered business address';
    var nl=document.getElementById('name-label'); if(nl) nl.textContent=indiv?'Full name':'Company legal name';
  }
  form.addEventListener('input',function(){ if(!signed){ toggle(); build(); } });
  form.addEventListener('change',function(){ if(!signed){ toggle(); build(); } });
  toggle(); build();

  // Signature pad
  var ctx=sigBox.getContext('2d'), drawing=false, inked=false;
  function size(){ var r=sigBox.getBoundingClientRect(), d=window.devicePixelRatio||1; sigBox.width=r.width*d; sigBox.height=r.height*d; ctx.setTransform(d,0,0,d,0,0); ctx.lineWidth=2.2; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='#0B1F4D'; inked=false; }
  size(); window.addEventListener('resize',function(){ if(!signed) size(); });
  function pt(e){ var r=sigBox.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; }
  sigBox.addEventListener('pointerdown',function(e){ if(signed) return; drawing=true; sigBox.setPointerCapture(e.pointerId); var p=pt(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); });
  sigBox.addEventListener('pointermove',function(e){ if(!drawing) return; var p=pt(e); ctx.lineTo(p.x,p.y); ctx.stroke(); inked=true; });
  ['pointerup','pointercancel','pointerleave'].forEach(function(t){ sigBox.addEventListener(t,function(){ drawing=false; }); });
  document.getElementById('sig-clear').addEventListener('click',function(){ if(!signed){ ctx.clearRect(0,0,sigBox.width,sigBox.height); inked=false; } });

  function sigData(){ // compact PNG of the drawn signature
    var c=document.createElement('canvas'); c.width=360; c.height=Math.round(360*sigBox.height/sigBox.width);
    c.getContext('2d').drawImage(sigBox,0,0,c.width,c.height); return c.toDataURL('image/png');
  }
  function sha256(text){
    if(!(window.crypto&&crypto.subtle)) return Promise.resolve('unavailable');
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)).then(function(b){ return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2);}).join(''); });
  }

  var err=document.getElementById('nda-error'), btn=document.getElementById('nda-sign');
  form.addEventListener('submit',function(e){
    e.preventDefault(); if(signed) return;
    var missing=[];
    form.querySelectorAll('[required]').forEach(function(i){ if(i.closest('[hidden]')) return; if(i.type==='checkbox'?!i.checked:!(i.value||'').trim()) missing.push(i); });
    if(!inked) missing.push(sigBox);
    form.querySelectorAll('.needs').forEach(function(m){m.classList.remove('needs');}); sigBox.classList.remove('needs');
    if(missing.length){ err.textContent='Please complete the highlighted fields'+(inked?'':', and draw your signature')+'.'; err.hidden=false; missing.forEach(function(m){m.classList.add('needs');}); (missing[0].focus&&missing[0].focus()); return; }
    if(v('typed_name').replace(/\s+/g,' ').toLowerCase()!==v('signer_name').replace(/\s+/g,' ').toLowerCase()) { err.textContent='Please type your name exactly as entered under “Signatory name”.'; err.hidden=false; form.elements['typed_name'].classList.add('needs'); return; }
    if((form.elements['bot-field'].value||'').length) return;
    err.hidden=true; btn.disabled=true; btn.textContent='Signing…';
    var now=new Date(), rnd=Math.random().toString(36).slice(2,6).toUpperCase();
    var sgd=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).format(now).replace(/-/g,'');
    var ref='NDA-'+sgd+'-'+rnd;
    signed={when:now.toISOString(),whenSGT:fmtSGT(now),sig:sigData(),signer:v('signer_name'),ref:ref,hash:'…'};
    build();
    var plain=out.innerText;
    sha256(plain).then(function(h){
      signed.hash=h; build(); plain=out.innerText;
      form.querySelectorAll('input,select,textarea,button:not(.keep)').forEach(function(i){ i.disabled=true; });
      sigBox.classList.add('locked');
      var data={
        _subject:'Signed NDA: '+v('client_name')+' ('+ref+')', _replyto:v('signer_email'),
        reference:ref, nda_version:NDA_VERSION, signed_at_singapore:signed.whenSGT, signed_at_utc:signed.when,
        signer_local_time:now.toString(), nda_type:(v('direction')==='mutual'?'Mutual':'One-way (Client discloses to Company)'),
        patent_ip_terms:(v('ip_clauses')?'Included':'Not included'), governing_law:(v('law')==='india'?'India (Bengaluru arbitration)':'Singapore (SIAC arbitration)'),
        client_type:v('client_type'), client_name:v('client_name'), client_registration_no:v('client_reg'), client_country:v('client_country'), client_address:v('client_address'),
        specific_purpose:v('purpose')||'(generic)', signatory_name:v('signer_name'), signatory_title:v('signer_title'), signatory_email:v('signer_email'), signatory_phone:v('signer_phone'),
        typed_signature:v('typed_name'), electronic_signature_consent:'Yes', document_sha256:h,
        drawn_signature_png:signed.sig, full_agreement_text:plain, browser:navigator.userAgent
      };
      var done=function(ok,why){
        document.getElementById('nda-done').hidden=false;
        document.getElementById('nda-done-msg').textContent= ok
          ? 'Signed and sent to De Incubator. Reference '+ref+'. Rajiv Ranjan will countersign and send you the executed copy.'
          : 'Signed. Your email app has opened with the details. Please press Send so De Incubator receives it. Reference '+ref+'.'+(why?' (Online sending failed: '+why+')':'');
        btn.textContent='Signed'; document.getElementById('nda-done').scrollIntoView({behavior:'smooth',block:'center'});
        if(window.gtag) gtag('event','nda_signed',{nda_type:data.nda_type});
      };
      if(NDA_FORMSPREE_ID){
        var fd=new FormData(); Object.keys(data).forEach(function(k){ fd.append(k,data[k]); });
        fetch('https://formspree.io/f/'+NDA_FORMSPREE_ID,{method:'POST',headers:{'Accept':'application/json'},body:fd})
          .then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ if(!r.ok) throw ((j.errors&&j.errors.map(function(x){return x.message;}).join('; '))||j.error||('HTTP '+r.status)); done(true); }); })
          .catch(function(why){ mail(data); done(false,why); });
      } else { mail(data); done(false); }
    });
  });
  function mail(d){
    var keys=['reference','nda_version','signed_at_singapore','nda_type','patent_ip_terms','governing_law','client_type','client_name','client_registration_no','client_country','client_address','specific_purpose','signatory_name','signatory_title','signatory_email','signatory_phone','typed_signature','document_sha256'];
    var body=keys.map(function(k){return k.replace(/_/g,' ')+': '+(d[k]||'');}).join('\n')+'\n\nThe signed copy with the drawn signature was saved by the signer as PDF.';
    window.location.href='mailto:'+NDA_EMAIL+'?subject='+encodeURIComponent(d._subject)+'&body='+encodeURIComponent(body);
  }
  document.getElementById('nda-print').addEventListener('click',function(){ window.print(); });
})();
