const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
// Gentle hero slideshow inspired by the reference portfolio layouts.
const heroName=document.querySelector('#hero-name');
const heroRole=document.querySelector('#hero-role');
if(heroName&&heroRole){
  const slides=[
    {name:'Swetha V.',role:'BCA Graduate'},
    {name:'Swetha V.',role:'Software Trainee'},
    {name:'Swetha V.',role:'Aspiring Web Developer'}
  ];
  let slideIndex=0;
  window.setInterval(()=>{
    slideIndex=(slideIndex+1)%slides.length;
    heroName.classList.add('slide-out');
    heroRole.classList.add('slide-out');
    window.setTimeout(()=>{
      heroName.textContent=slides[slideIndex].name;
      heroRole.textContent=slides[slideIndex].role;
      heroName.classList.remove('slide-out');
      heroRole.classList.remove('slide-out');
    },250);
  },3000);
}

const dialog=document.querySelector('#preview-dialog');const preview=document.querySelector('#preview-image');
document.querySelectorAll('.certificate-preview').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.preview;if(!src)return;preview.src=src;preview.onerror=()=>{preview.onerror=null;alert('Add your certificate image at '+src+' before previewing it.');if(dialog.open)dialog.close();};dialog.showModal();}));
const close=document.querySelector('.dialog-close');if(close&&dialog)close.addEventListener('click',()=>dialog.close());
if(dialog)dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const form=document.querySelector('#contact-form');if(form){form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const status=document.querySelector('#form-status');status.textContent='Your fields look valid. Message delivery is not connected yet; configure an email service to receive submissions.';status.setAttribute('aria-live','polite');});}
