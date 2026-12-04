'use strict';
/** No scroll listeners or continuous physics. One reveal per frame and a bounded, cancelable tap. */
(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const canAnimate=typeof Element.prototype.animate==='function';
 const settling='cubic-bezier(.16,1,.3,1)';
 const shifts=[
  {selector:'.intro-top',lift:20,opacity:.35,duration:620,threshold:.24},
  {selector:'.show-inner .slide-kicker',lift:12,opacity:.45,duration:480,threshold:.7},
  {selector:'.chapter-heading',lift:14,opacity:.38,duration:480,threshold:.65},
  {selector:'.motion-frame',lift:18,opacity:.44,duration:560,threshold:.26},
  {selector:'.itinerary-section .dates, .night-hero .shell, .map-layout',lift:16,opacity:.48,duration:530,threshold:.22},
  {selector:'.gallery-section .gallery button',lift:13,opacity:.53,duration:490,threshold:.32}
 ];
 const active=new Set(), feedback=new WeakMap(), ripples=new WeakMap(), observers=[];
 function play(el,frames,options,finished){
   const a=el.animate(frames,options);active.add(a);
   const done=()=>{active.delete(a);if(finished)finished(a);};
   a.addEventListener('finish',done,{once:true});a.addEventListener('cancel',done,{once:true});
   return a;
 }
 function setupReveal(){
   if(preference.matches||!canAnimate||!('IntersectionObserver' in window))return;
   shifts.forEach(rule=>{
     const entries=[...document.querySelectorAll(rule.selector)].filter(el=>!el.hasAttribute('data-revealed'));
     if(!entries.length)return;
     const o=new IntersectionObserver((seen)=>{
       seen.filter(e=>e.isIntersecting&&e.intersectionRatio>=rule.threshold).forEach((e,i)=>{
         const el=e.target;o.unobserve(el);el.setAttribute('data-revealed','');
         if(preference.matches||el.getBoundingClientRect().top<80)return;
         play(el,[{opacity:rule.opacity,transform:'translateY('+rule.lift+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:rule.duration,easing:settling,delay:Math.min(i*34,96),fill:'backwards'});
       });
     },{threshold:rule.threshold});
     entries.forEach(el=>o.observe(el));observers.push(o);
   });
 }
 function stopReveal(){observers.splice(0).forEach(o=>o.disconnect());[...active].forEach(a=>a.cancel());}
 setupReveal();preference.addEventListener('change',()=>{if(preference.matches)stopReveal();else setupReveal();});
 const chapters=document.querySelector('#chapters');
 if(!chapters)return;
 chapters.addEventListener('click',event=>{
   const el=event.target;
   if(!(el instanceof Element)||el.closest('a'))return;
   const card=el.closest('.place');
   if(!card)return;
   card.dataset.bubbleFeedback='';
   clearTimeout(feedback.get(card));feedback.set(card,setTimeout(()=>delete card.dataset.bubbleFeedback,430));
   if(preference.matches||!canAnimate)return;
   const surface=card.querySelector('.bubble-surface'), rect=card.getBoundingClientRect();
   const rel=event.detail>0&&rect.width>0?Math.max(-1,Math.min(1,(event.clientX-rect.left-rect.width/2)/(rect.width/2))):0;
   const roll=rel*2.15, drift=rel*3.5;
   ripples.get(card)?.cancel();
   card.dataset.bubbling='';
   const a=play(surface,[
      {offset:0,transform:'translate3d(0,0,0) scale(1,1)',easing:'cubic-bezier(.45,0,.7,.46)'},
      {offset:.14,transform:'translate3d(0,2px,0) scale(1.022,.971)',easing:settling},
      {offset:.48,transform:'translate3d('+drift+'px,-15px,0) rotate('+roll+'deg) scale(.989,1.032)',easing:'cubic-bezier(.42,0,.58,1)'},
      {offset:.75,transform:'translate3d(0,2px,0) rotate('+(-roll*.35)+'deg) scale(1.014,.99)',easing:settling},
      {offset:.9,transform:'translate3d(0,-2px,0) scale(1,1.004)',easing:settling},
      {offset:1,transform:'translate3d(0,0,0) scale(1,1)'}
   ],{duration:565,fill:'none'},finished=>{if(ripples.get(card)===finished){ripples.delete(card);delete card.dataset.bubbling;}});
   ripples.set(card,a);
 });
})();
