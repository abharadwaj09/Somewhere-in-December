'use strict';
const $=s=>document.querySelector(s);
const {images,places,img,path,mapLink,directionLink,bindMenu,storyHref}=DecemberPlaces;
const plan=[
 ['10','Departure','Hyderabad to Arunachalam','hyderabad',['Start our journey from Hyderabad.','Keep the first night for travel.']],
 ['11','Arunachalam','Temple and hill','temple',['Visit Arunachaleswarar Temple for darshan.','Walk the approximately 14 km Girivalam together.']],
 ['12','White Town','The city by the sea','white',['Arrive in Pondicherry and check in near French Colony / White Town.','Wander the heritage streets and visit Rock Beach and the Promenade.','Finish over dinner and a walk through the food streets.']],
 ['13','Coast & boats','A full day by the water','paradise',['Explore the beaches and consider a local mangrove boat tour.','Fit in Chunnambar / Paradise Beach if time and boat availability allow.','Leave room for cafés, shopping and an evening walk.','Leave for Hyderabad at night.']],
 ['14','Home','Back in Hyderabad','hyderabad',['Reach Hyderabad.','End of the planned journey.']]
];
const cafes=[
 ['Baker Street','A bakery stop for pastries and something sweet.','Baker Street Bussy Street Puducherry'],
 ['Ciclo Café','An option for a sit-down café break.','Ciclo Cafe Puducherry'],
 ['Cherrypond Garden Cafe & Bar','A garden café and bar option for the evening.','Cherrypond Garden Cafe and Bar Puducherry'],
 ['THE SPOT','A White Town option for a meal or an evening stop.','The Spot White Town Puducherry','spot']
];
bindMenu();
const placeGuide=DecemberDetails.make(places);
const storyIndex=(name,group)=>'<div><p>'+name+'</p><ul>'+group.map(p=>'<li><a href="'+storyHref(p[0])+'">'+p[1]+'</a></li>').join('')+'</ul></div>';
$('#home-story-index').innerHTML=storyIndex('Arunachalam stories',places.slice(0,2))+storyIndex('Pondicherry stories',places.slice(2));

const stage=$('.show');let active=0,bank=0,timer,paint=0,visible=false,hover=false,focus=false,userPlayed=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');let play=!reduced.matches;
const layers=[$('#frameA'),$('#frameB')];
const dots=places.map((p,i)=>{let b=document.createElement('button');b.className='dot';b.type='button';b.setAttribute('aria-label','Show '+p[1]);b.addEventListener('click',()=>go(i,true));$('#dots').append(b);return b;});
function refreshPlay(){const b=$('#play');b.textContent=play?'Ⅱ':'▶';b.setAttribute('aria-label',play?'Pause slideshow':'Play slideshow');}
function syncAutoplay(){clearInterval(timer);if(play&&visible&&!hover&&!focus&&!document.hidden&&!placeGuide.isOpen())timer=setInterval(()=>go(active+1),6500);}
function go(index,announce=false){active=(index+places.length)%places.length;const p=places[active],serial=++paint;$('#count').textContent=String(active+1).padStart(2,'0')+' / '+places.length;$('#slide-loc').textContent=p[2];$('#slide-title').textContent=p[1];$('#slide-copy').textContent=p[3];$('#slide-do').textContent=p[4];$('#slide-map').href=mapLink(p[5]);$('#slide-story').href=storyHref(p[0]);$('#slide-map').target='_blank';$('#slide-map').rel='noopener noreferrer';dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===active)));if(announce){$('#slide-announcement').textContent='Destination '+(active+1)+' of '+places.length+': '+p[1];syncAutoplay();}
const current=layers[bank];const incoming=layers[1-bank];const src=path(p[0]);if(current.getAttribute('src')===src)return;
incoming.src=src;incoming.alt=images[p[0]][1];incoming.style.setProperty('--position',p[7]);incoming.hidden=false;
const make=()=>{if(serial!==paint)return;incoming.classList.add('active');current.classList.remove('active');bank=1-bank;};if(incoming.complete&&incoming.naturalWidth)requestAnimationFrame(make);else incoming.decode().then(make,()=>{});
}
$('#slide-details').addEventListener('click',e=>{placeGuide.open(active,e.currentTarget);syncAutoplay();});
placeGuide.onClose(syncAutoplay);
$('#prev').addEventListener('click',()=>go(active-1,true));$('#next').addEventListener('click',()=>go(active+1,true));
$('#play').addEventListener('click',()=>{userPlayed=true;play=!play;refreshPlay();syncAutoplay();});
stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;syncAutoplay();}});stage.addEventListener('pointerleave',()=>{hover=false;syncAutoplay();});
stage.addEventListener('focusin',e=>{focus=e.target.id!=='play';syncAutoplay();});stage.addEventListener('focusout',e=>{if(!stage.contains(e.relatedTarget)){focus=false;syncAutoplay();}});
stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1),true);}});
document.addEventListener('visibilitychange',syncAutoplay);reduced.addEventListener('change',()=>{if(!userPlayed){play=!reduced.matches;refreshPlay();syncAutoplay();}});
if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncAutoplay();},{threshold:.22}).observe(stage);}else{visible=true;}
go(0);refreshPlay();syncAutoplay();

$('#cafes').innerHTML=cafes.map(([name,copy,q,id])=>'<article>'+(id?img(id):'')+'<h3>'+name+'</h3><p>'+copy+'</p><a class="under" target="_blank" rel="noopener noreferrer" href="'+mapLink(q)+'">Find on Maps</a></article>').join('');
const dayButtons=plan.map(([d,short],i)=>{const b=document.createElement('button');b.innerHTML='<strong>DEC '+d+'</strong><span>'+short+'</span>';b.onclick=()=>selectDay(i);$('#dates').append(b);return b;});
function selectDay(i){const [d,,title,id,lines]=plan[i];dayButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#day').innerHTML='<div class="day-copy"><p class="eyebrow">DECEMBER '+d+'</p><h3>'+title+'</h3><ul>'+lines.map(l=>'<li>'+l+'</li>').join('')+'</ul></div>'+img(id);}
selectDay(0);
const groups=['All stops','Arunachalam','White Town','North-side beaches','South-side & boating'];let filter=groups[0],picked=0,mapLoaded=false;
const filterBtns=groups.map(g=>{const b=document.createElement('button');b.textContent=g;b.onclick=()=>{filter=g;if(g!==groups[0]&&places[picked][6]!==g)picked=places.findIndex(p=>p[6]===g);renderMap(true);};$('#map-filters').append(b);return b;});
function renderMap(refreshList=true){const p=places[picked];filterBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(groups[i]===filter)));
 if(refreshList){$('#map-list').replaceChildren();places.forEach((v,i)=>{if(filter!==groups[0]&&filter!==v[6])return;const b=document.createElement('button');b.dataset.place=i;b.textContent=v[1];b.onclick=()=>{picked=i;renderMap(false);};$('#map-list').append(b);});}
 $('#map-list').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.place)===picked)));
 $('#map-name').textContent=p[1];$('#map-story').href=storyHref(p[0]);$('#map-about').textContent=DecemberDetails.profiles[p[0]].about;$('#map-detail').textContent=p[0]==='river'?'Explore the area; the map is a search, not a confirmed boarding pin.':p[2];$('#directions').href=p[0]==='river'?mapLink(p[5]):directionLink(p[5]);$('#directions').textContent=p[0]==='river'?'Search the area':'Open directions';
 if(mapLoaded){const f=document.createElement('iframe');f.title='Google Maps: '+p[1];f.referrerPolicy='no-referrer-when-downgrade';f.src='https://maps.google.com/maps?q='+encodeURIComponent(p[5])+'&output=embed';$('#embed').replaceChildren(f);}
}
$('#map-details').onclick=e=>placeGuide.open(picked,e.currentTarget);
$('#load-map').onclick=()=>{mapLoaded=!mapLoaded;$('#load-map').textContent=mapLoaded?'Hide map':'Load map';if(!mapLoaded)$('#embed').replaceChildren();renderMap(false);};renderMap();
