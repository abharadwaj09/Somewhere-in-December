'use strict';
const DecemberDetails=(()=>{
const profiles={
  "temple": {
    "about": "Also called Annamalaiyar Temple, this Shiva temple sits at the foot of Arunachala Hill. Its tall, tiered gopurams mark the entrances to a series of walled courtyards. Tiruvannamalai’s Shiva tradition associates the shrine with fire.",
    "highlights": [
      "Start with darshan at the main shrine.",
      "Look up at the carved gateway towers and take in the scale of the courtyards.",
      "Pair the temple with Girivalam, the walk around the hill."
    ],
    "plan": "Dec 11 · First stop in Arunachalam. Leave time for the darshan queue before starting the walk.",
    "note": "Check current darshan timings, entry rules and photography restrictions before the visit.",
    "source": [
      "Tiruvannamalai District",
      "https://tiruvannamalai.nic.in/tourism/arulmigu-arunchalaeswarar-temple/"
    ]
  },
  "hill": {
    "about": "Girivalam is the devotional walk around Arunachala Hill, not a climb to the summit. The roughly 14 km circuit passes eight traditional Lingam shrines, with views of the hill from different sides.",
    "highlights": [
      "Walk the full circuit if the group is comfortable with the distance.",
      "Look for the traditional shrines, including Indra, Agni and Vayu Lingams.",
      "Build in water and rest stops so everyone can stay together."
    ],
    "plan": "Dec 11 · After darshan. The itinerary sets aside roughly 3–5 hours, depending on pace and stops.",
    "note": "Bring water and check local route guidance. Queues and crowds can change on festival and full-moon days.",
    "source": [
      "District Girivalam guide",
      "https://tiruvannamalai.nic.in/girivalam/"
    ]
  },
  "white": {
    "about": "White Town is Pondicherry’s historic French Quarter, just inland from the seafront. Its tree-lined streets mix French and Indian architecture, with shaded heritage buildings, bright shutters and cafés tucked into old houses.",
    "highlights": [
      "Wander Rue Romain Rolland and the surrounding lanes.",
      "Look for verandahs, carved balconies and colourful doors.",
      "Stop for coffee or a bakery snack, then walk toward the Promenade."
    ],
    "plan": "Dec 12 · Explore on foot after check-in, before heading to Rock Beach.",
    "note": "This is a lived-in neighbourhood. Ask before photographing people or entering private courtyards.",
    "source": [
      "Incredible India: French Quarter",
      "https://www.incredibleindia.gov.in/en/puducherry/puducherry/the-french-quarter"
    ]
  },
  "rock": {
    "about": "Rock Beach and Promenade Beach refer to Pondicherry’s central rock-lined waterfront. The draw is a walk beside the Bay of Bengal, not a sandy beach day.",
    "highlights": [
      "Walk the seafront along Goubert Avenue.",
      "Use the Gandhi statue as an easy meeting point.",
      "Watch the waves from the promenade and return after dark for the waterfront lights."
    ],
    "plan": "Dec 12 · An easy evening follow-up to White Town and before dinner.",
    "note": "Stay on the walkway rather than climbing onto wet rocks. This is a viewing and walking stop, not a swimming plan.",
    "source": [
      "Incredible India: sites and seafront",
      "https://www.incredibleindia.gov.in/en/puducherry/puducherry/where-to-eat-shop-and-sightsee-in-pondicherry"
    ]
  },
  "serenity": {
    "about": "Serenity Beach is north of central Pondicherry, near Kottakuppam. It’s a sandy stretch with fishing boats, palm trees and a local surf scene.",
    "highlights": [
      "Go early for quieter light and shoreline photos.",
      "Watch the boats from a respectful distance while people are working.",
      "If surfing interests the group, ask a local school about a supervised lesson and conditions."
    ],
    "plan": "Dec 13 · The north-side option. Try it first if you want sunrise; skip it if you’d rather keep the day focused south.",
    "note": "Treat surf and swimming conditions as day-specific. Follow posted advice and give fishing crews room.",
    "source": [
      "Incredible India: Exploring Puducherry",
      "https://www.incredibleindia.gov.in/en/puducherry/puducherry/exploring-puducherry"
    ]
  },
  "eden": {
    "about": "Eden Beach is in Chinna Veerampattinam, south of Pondicherry harbour. It gives the group a sandy coast stop separate from the city’s rocky Promenade.",
    "highlights": [
      "Take a shoreline walk and set aside time for group photos.",
      "Pair it geographically with the other south-side stops instead of doubling back from White Town.",
      "Make this the simpler beach option if you don’t want to commit to a ferry."
    ],
    "plan": "Dec 13 · A flexible south-side stop before deciding how much boating fits.",
    "note": "Check posted access and water-safety notices on arrival. Don’t count on a swim in the itinerary.",
    "source": [
      "Puducherry coastal management report",
      "https://dste.py.gov.in/PCZMA/Pdf/CZMP_2019/Draft_SMP.pdf#page=146"
    ]
  },
  "paradise": {
    "about": "Paradise Beach is the sandy stop reached by a boat ride from Chunnambar Boat House in the plan. The ride across the backwater and the beach are two parts of the same outing.",
    "highlights": [
      "Start at the Chunnambar Boat House terminal for the boat option.",
      "Leave time to walk the sand, take photos or play a beach game.",
      "Plan the return to the terminal before setting out from the beach."
    ],
    "plan": "Dec 13 · Optional. Do it only if the boat schedule leaves enough time for your night departure.",
    "note": "Confirm the boat is running, the fare, the last return and any weather changes. No ride or ticket is booked.",
    "source": [
      "Incredible India: Chunnambar and Paradise Beach",
      "https://www.incredibleindia.gov.in/en/puducherry/puducherry/chunnambar-boat-house"
    ]
  },
  "river": {
    "about": "Puducherry’s local mangroves grow around the Ariyankuppam–Thengaithittu backwaters. A boat tour here is a separate outing from the Chunnambar ferry and from the more distant Pichavaram forest.",
    "highlights": [
      "Ask whether the chosen route goes through the mangrove channels.",
      "Look for exposed roots and changes in the waterway as the boat moves from open river to narrower channels.",
      "Get the operator’s exact boarding pin, not just an area search result."
    ],
    "plan": "Dec 13 · Optional. If you have time for only one boat outing, choose between mangroves and the Paradise Beach ferry.",
    "note": "Confirm boarding, route, duration, fare, conditions and life jackets with the operator. The photo shows the wider Ariyankuppam River, not the confirmed launch.",
    "source": [
      "Puducherry coastal zone plan",
      "https://dste.py.gov.in/ppcc/pdf/publichearing/czmp-pdy/CZMP-Report-English.pdf#page=31"
    ]
  },
  "boats": {
    "about": "Chunnambar Boat House is in Nonankuppam, on the backwater side of the Paradise Beach outing. It’s where you arrange the boat leg rather than the beach itself.",
    "highlights": [
      "Use the boat house as the arrival point for the Paradise Beach ride.",
      "Check the outbound and return departures before buying a ticket.",
      "Enjoy the backwater views during the crossing if the ferry fits the day."
    ],
    "plan": "Dec 13 · Pair it with Paradise Beach. Allow extra time for the queue and return crossing.",
    "note": "Check operating hours and fares through the Puducherry Tourism boat portal or at the counter. Weather and availability can affect service.",
    "source": [
      "Puducherry Tourism: boat booking portal",
      "https://pondytourism.py.gov.in/"
    ]
  },
  "night": {
    "about": "After dark, keep the evening close to White Town and the Promenade. The plan combines a café or dinner stop, a look around the shopping streets and a final seafront walk.",
    "highlights": [
      "Browse Mission Street or Nehru Street for snacks and shopping.",
      "Pick a White Town café, bakery or restaurant for a sit-down break.",
      "Return to the lit Promenade if the group wants a quiet walk by the sea."
    ],
    "plan": "Dec 12 · After Rock Beach. On Dec 13, make any evening stop short enough to meet your Hyderabad departure.",
    "note": "The café list is a shortlist, not a reservation. Check hours and how you’ll get back before choosing.",
    "source": [
      "Incredible India: food, shopping and the Promenade",
      "https://www.incredibleindia.gov.in/en/puducherry/puducherry/where-to-eat-shop-and-sightsee-in-pondicherry"
    ]
  }
};
 const {path,images,mapLink}=DecemberPlaces;
 const icon=(d)=>'<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
 const control=(id,label,shape)=>'<button type="button" class="scene-icon" id="'+id+'" aria-label="'+label+'">'+icon(shape)+'</button>';
 function make(places){
   const dp=document.createElement('dialog');dp.className='scene-dialog guide-dialog';dp.id='place-dialog';dp.setAttribute('aria-labelledby','place-name');
   dp.innerHTML='<div class="place-dialog-shell">'+control('place-close','Close place','m6 6 12 12M18 6 6 18')+'<div class="place-pop-content"><div class="place-pop-image"><img id="place-photo" alt=""></div><div class="place-pop-body"><p class="scene-step-loc" id="place-location"></p><h3 id="place-name"></h3><p id="place-about"></p><section class="guide-section" aria-labelledby="guide-see"><h4 id="guide-see">What to see and do</h4><ul id="place-highlights"></ul></section><section class="guide-section" aria-labelledby="guide-plan"><h4 id="guide-plan">Where it fits in our trip</h4><p id="place-plan"></p></section><section class="guide-section" aria-labelledby="guide-know"><h4 id="guide-know">Before you go</h4><p id="place-note"></p></section><div class="guide-links"><a class="pill dark" id="place-map" target="_blank" rel="noopener noreferrer">View on Google Maps</a><a class="under guide-source" id="place-source" target="_blank" rel="noopener noreferrer"></a></div></div></div><div class="place-pop-controls">'+control('place-prev','Previous place','M15 5l-7 7 7 7')+'<span id="place-count" aria-live="polite"></span>'+control('place-next','Next place','M9 5l7 7-7 7')+'</div></div>';
   document.body.append(dp);
   const f=(id)=>dp.querySelector('#'+id);
   let selected=0,opener,photoTransition;
   const preference=matchMedia('(prefers-reduced-motion: reduce)');
   function fill(i,animate=false){
     selected=(i+places.length)%places.length;const p=places[selected],g=profiles[p[0]],ph=f('place-photo');
     dp.querySelector('.place-pop-content').scrollTop=0;ph.src=path(p[0]);ph.alt=images[p[0]][1];ph.style.objectPosition=p[7];
     for(const [k,s] of Object.entries({location:p[2],name:p[1],about:g.about,plan:g.plan,note:g.note,count:String(selected+1).padStart(2,'0')+' / '+String(places.length).padStart(2,'0')}))f('place-'+k).textContent=s;
     const list=f('place-highlights');list.replaceChildren(...g.highlights.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
     f('place-map').href=mapLink(p[5]);f('place-map').textContent=p[0]==='river'?'Search the area on Maps':'View on Google Maps';
     const source=f('place-source');source.textContent=g.source[0];source.href=g.source[1];
     if(animate&&!preference.matches&&typeof ph.animate==='function'){
       photoTransition?.cancel();
       photoTransition=ph.animate([{opacity:.55,transform:'scale(1.045)'},{opacity:1,transform:'scale(1)'}],{duration:320,easing:'cubic-bezier(.18,1,.3,1)'});
     }
   }
   function open(i,from){ if(!Number.isInteger(i)||i<0||i>=places.length)return; opener=from;fill(i);if(!dp.open)dp.showModal();f('place-close').focus({preventScroll:true}); }
   f('place-close').onclick=()=>dp.close();
   f('place-prev').onclick=()=>fill(selected-1,true);f('place-next').onclick=()=>fill(selected+1,true);
   dp.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();fill(selected+(e.key==='ArrowRight'?1:-1),true);}});
   dp.addEventListener('click',e=>{if(e.target===dp){const b=dp.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dp.close();}});
   dp.addEventListener('close',()=>{photoTransition?.cancel();opener?.focus({preventScroll:true});});
   return {open,isOpen:()=>dp.open,onClose:fn=>dp.addEventListener('close',fn)};
 }
 return {make,profiles};
})();
