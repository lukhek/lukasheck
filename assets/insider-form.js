// Wiederverwendbar: <form class="ins-form" data-source="home"> (Sprache aus <html lang>)
(function(){
  var T={
    de:{ok:'Danke, du bist dabei.',email:'Bitte gib eine gültige E-Mail-Adresse ein.',consent:'Bitte stimme dem Erhalt des HECK Insider zu.',err:'Das hat leider nicht geklappt. Bitte versuche es gleich noch einmal.'},
    en:{ok:'Thank you, you are in.',email:'Please enter a valid email address.',consent:'Please agree to receive the HECK Insider.',err:'Something went wrong. Please try again in a moment.'}
  };
  var lang=(document.documentElement.lang||'en').slice(0,2)==='de'?'de':'en';
  document.querySelectorAll('form.ins-form').forEach(function(f){
    var msg=f.querySelector('.ins-msg'),btn=f.querySelector('button');
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var email=f.elements.email.value.trim(),consent=f.elements.consent.checked;
      msg.className='ins-msg';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){msg.textContent=T[lang].email;msg.classList.add('err');return;}
      if(!consent){msg.textContent=T[lang].consent;msg.classList.add('err');return;}
      btn.disabled=true;var lbl=btn.textContent;btn.textContent=lang==='de'?'Wird gesendet…':'Sending…';
      fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:email,consent:true,lang:lang,source:f.dataset.source||'website',website:f.elements.website.value})})
      .then(function(r){if(!r.ok)throw 0;msg.textContent=T[lang].ok;msg.classList.add('ok');f.reset();document.dispatchEvent(new CustomEvent('ins:ok',{detail:{source:f.dataset.source}}));
        if(window.fbq)try{fbq('track','Lead')}catch(x){}})
      .catch(function(){msg.textContent=T[lang].err;msg.classList.add('err');})
      .then(function(){btn.disabled=false;btn.textContent=lbl;});
    });
  });
})();
