'use strict';
const DecemberStories=(()=>{
 const {images,path,mapLink,storyId}=DecemberPlaces;
 const guides=DecemberDetails.profiles;

 function mount(host,local,details){
   const arrow=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
   function photo(p,i){
     const id=p[0],night=id==='night',copy=guides[id],slug=storyId(id),note=night?'Our evening plan':'Where it fits in our trip';
     const focal=' style="--place-focus:'+p[7]+'"';
     return '<article tabindex="-1" class="place-story'+(night?' after-dark-story':'')+'" id="'+slug+'" aria-labelledby="'+slug+'-title">'+
      '<div class="story-image"'+focal+'><img loading="'+(i===0?'eager':'lazy')+'" decoding="async" src="'+path(id)+'" alt="'+images[id][1]+'"><button type="button" class="story-open-hit" aria-label="Open '+p[1]+'" aria-haspopup="dialog" data-story-details="'+i+'"></button><div class="shell story-image-text">'+
      '<p class="eyebrow">'+p[2]+'</p><h3 id="'+slug+'-title">'+p[1]+'</h3><p class="story-sting">'+p[3]+'</p>'+
      '<button type="button" class="pill glass story-action" aria-haspopup="dialog" data-story-details="'+i+'">Open photo &amp; guide</button></div></div>'+
      '<div class="story-content"><div class="shell story-grid"><div class="story-main"><h4>Get to know this place</h4><p>'+copy.about+'</p>'+
      '<h4>What to see and do</h4><ul>'+copy.highlights.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+
      '<aside class="story-fieldnotes" aria-label="Visit notes"><h4>'+note+'</h4><p>'+copy.plan+'</p><h4>Before you go</h4><p>'+copy.note+'</p>'+
      '<div class="story-links"><a class="pill '+(night?'primary':'dark')+'" href="'+mapLink(p[5])+'" target="_blank" rel="noopener noreferrer">'+(id==='river'?'Search the area on Maps':'View on Google Maps')+'</a><a class="story-source under" href="'+copy.source[1]+'" target="_blank" rel="noopener noreferrer">'+copy.source[0]+'</a></div></aside></div></div></article>';
   }
   const shell='<div class="story-nav"><div class="shell story-nav-inner"><label for="story-jump">Jump to a place</label><select id="story-jump">'+local.map((p,i)=>'<option value="'+i+'">'+p[1]+'</option>').join('')+'</select><span id="story-progress" aria-hidden="true"></span><button id="story-prev" class="scene-icon" type="button" aria-label="Previous place story">'+arrow('M15 5l-7 7 7 7')+'</button><button id="story-next" class="scene-icon" type="button" aria-label="Next place story">'+arrow('M9 5l7 7-7 7')+'</button></div></div>';
   host.innerHTML=shell+local.map(photo).join('');
   const $=s=>host.querySelector(s), sections=[...host.querySelectorAll('.place-story')], select=$('#story-jump'), bar=$('.story-nav'), previous=$('#story-prev'), next=$('#story-next'), meter=$('#story-progress');
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   let active=-1,queued=false,jumping=false;
   function selectStory(i){if(i===active)return;active=i;select.value=String(i);meter.textContent=String(i+1).padStart(2,'0')+' / '+String(sections.length).padStart(2,'0');previous.disabled=i===0;next.disabled=i===sections.length-1;bar.dataset.storyIndex=String(i);}
   function tick(){queued=false;if(details.isOpen()||jumping)return;let i=0;const line=Math.max(bar.getBoundingClientRect().bottom+40,innerHeight*.38);for(let j=0;j<sections.length;j++){if(sections[j].getBoundingClientRect().top<=line)i=j;else break;}selectStory(i);}
   function sync(){if(!queued){queued=true;requestAnimationFrame(tick);}}
   function jump(i){const to=sections[i];if(!to)return;jumping=true;selectStory(i);history.replaceState(null,'','#'+to.id);to.scrollIntoView({block:'start',behavior:'instant'});requestAnimationFrame(()=>{jumping=false;sync();});}
   select.addEventListener('change',()=>jump(Number(select.value)));previous.onclick=()=>jump(active-1);next.onclick=()=>jump(active+1);
   addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync,{passive:true});details.onClose(sync);
   host.addEventListener('click',e=>{const b=e.target instanceof Element&&e.target.closest('[data-story-details]');if(b)details.open(Number(b.dataset.storyDetails),b);});
   function initialHash(){const to=sections.findIndex(x=>'#'+x.id===location.hash);if(to>=0)jump(to);else sync();}
   addEventListener('hashchange',initialHash);
   if(document.readyState==='complete')requestAnimationFrame(initialHash);else addEventListener('load',initialHash,{once:true});
   selectStory(0);
   if('IntersectionObserver' in window){
     const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;observer.unobserve(e.target);if(!motion.matches)e.target.classList.add('arrived');});},{threshold:.23});
     host.querySelectorAll('.story-image,.story-grid').forEach(x=>observer.observe(x));
   }
 }
 return {mount};
})();

if(document.body.dataset.destination){
 const {places,bindMenu}=DecemberPlaces;
 const local=document.body.dataset.destination==='arunachalam'?places.slice(0,2):places.slice(2);
 bindMenu();
 DecemberStories.mount(document.querySelector('#chapters'),local,DecemberDetails.make(local));
}
