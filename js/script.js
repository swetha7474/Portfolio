const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
// Rotating role text
const heroRole=document.querySelector('#hero-role');
if(heroRole){const roles=['BCA Graduate','Software Trainee','Aspiring Web Developer'];let i=0;
setInterval(()=>{heroRole.classList.add('slide-out');setTimeout(()=>{i=(i+1)%roles.length;heroRole.textContent=roles[i];heroRole.classList.remove('slide-out');},250);},3000);}

const dialog=document.querySelector('#preview-dialog');const preview=document.querySelector('#preview-image');
document.querySelectorAll('.certificate-preview').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.preview;if(!src)return;preview.src=src;preview.onerror=()=>{preview.onerror=null;alert('Add your certificate image at '+src+' before previewing it.');if(dialog.open)dialog.close();};dialog.showModal();}));
const close=document.querySelector('.dialog-close');if(close&&dialog)close.addEventListener('click',()=>dialog.close());
if(dialog)dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

// Contact form: emails the message through FormSubmit
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',async event=>{event.preventDefault();if(!form.reportValidity())return;
const status=document.querySelector('#form-status'),button=form.querySelector('button');
button.disabled=true;status.textContent='Sending…';
try{const data=Object.fromEntries(new FormData(form));data._subject='Portfolio message from '+data.name;
const res=await fetch('https://formsubmit.co/ajax/swethavelmurugan7474@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
const out=await res.json();if(!res.ok||String(out.success)!=='true')throw new Error(out.message);
status.textContent='Message sent. Thank you!';form.reset();}
catch(e){status.textContent='Message could not be sent. Please email swethavelmurugan7474@gmail.com directly.';}
button.disabled=false;});}

// Highlight the nav link for the section on screen
const links=[...document.querySelectorAll('.nav a')];
const spy=()=>{let id='home';links.forEach(l=>{const s=document.querySelector(l.hash);if(s&&s.getBoundingClientRect().top<innerHeight*.4)id=s.id;});
if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';links.forEach(l=>l.classList.toggle('active',l.hash==='#'+id));};
addEventListener('scroll',spy,{passive:true});spy();

// Reveal cards while scrolling
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}}));
document.querySelectorAll('.section-head,.skill-card,.certificate-card,.simple-project,.timeline article,.about-detail>*,.contact-form').forEach(el=>{el.classList.add('reveal');io.observe(el);});}
