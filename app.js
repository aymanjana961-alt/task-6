(function(){
  /* Put each application's real login URL here, e.g. dm:'https://studio.example.edu/login' */
  var APP_URLS={dm:'',portal:'',control:'',attendance:'',career:''};
  var m=document.getElementById('loginModal'),f=document.getElementById('loginForm'),
      app=document.getElementById('lgApp'),u=document.getElementById('lgUser'),
      pw=document.getElementById('lgPass'),n=document.getElementById('lgNote'),
      eye=document.getElementById('lgEye'),last=null;
  function open(key,btn){last=btn;if(key)app.value=key;n.textContent='';n.className='lg-note';
    m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){u.focus();},30);}
  function close(){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';if(last)last.focus();}
  document.querySelectorAll('[data-login]').forEach(function(b){b.addEventListener('click',function(){open(b.getAttribute('data-login'),b);});});
  document.getElementById('lgClose').addEventListener('click',close);
  m.addEventListener('click',function(e){if(e.target===m)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))close();});
  ['lgForgot','lgHelp'].forEach(function(id){document.getElementById(id).addEventListener('click',close);});
  eye.addEventListener('click',function(){var show=pw.type==='password';pw.type=show?'text':'password';eye.textContent=show?'Hide':'Show';eye.setAttribute('aria-label',show?'Hide password':'Show password');});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!u.value.trim()||!pw.value){n.textContent='Please enter your username and password.';n.className='lg-note err';return;}
    var url=APP_URLS[app.value];
    if(!url){n.textContent='Login is not connected to this application yet, so nothing was sent.';n.className='lg-note';return;}
    window.location.href=url;
  });
})();