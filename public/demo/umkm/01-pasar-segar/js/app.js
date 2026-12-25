const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav nav');menu?.addEventListener('click',()=>nav.classList.toggle('open'));
const toast=document.querySelector('.toast');let toastTimer;function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',()=>notify('Demo preview — connect this action to your business channel.')));
document.querySelector('#propertySearch')?.addEventListener('submit',e=>{e.preventDefault();notify('Demo search: connect listing data to show real results.')});
let saved=0;document.querySelectorAll('.save-item').forEach(b=>b.addEventListener('click',()=>{saved++;b.textContent='Saved ✓';document.querySelector('#savedCount').textContent=`Saved (${saved})`;notify('Property tool saved to your demo shortlist.')}));
if(window.gsap){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero h1',{y:35,opacity:0,duration:1,ease:'power3.out'});gsap.utils.toArray('main section:not(.hero)').forEach(section=>gsap.from(section.children,{y:24,opacity:0,duration:.65,stagger:.08,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 82%'}}));gsap.utils.toArray('.hero img').forEach(img=>gsap.to(img,{yPercent:-5,ease:'none',scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:true}}));}

// Art-direction interaction: split
document.querySelectorAll('.category-cards article').forEach(card=>card.addEventListener('mouseenter',()=>card.style.transform='translateY(-8px)'));document.querySelectorAll('.category-cards article').forEach(card=>card.addEventListener('mouseleave',()=>card.style.transform='translateY(0)'));
