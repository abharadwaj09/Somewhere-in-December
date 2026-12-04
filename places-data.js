'use strict';
const DecemberPlaces=(()=>{
const $=s=>document.querySelector(s);
const images={
 hero:['Rock Beach sunset','Warm sunset over the rocks and water at Pondicherry’s Rock Beach'],
 temple:['Arunachaleswarar Temple','Aerial view of the temple and its rectangular complex in Tiruvannamalai'],
 hill:['Arunachala Hill','Arunachala Hill rising above the edge of Tiruvannamalai'],
 white:['White Town','A leafy heritage street in White Town, Pondicherry'],
 rock:['Rock Beach','Waves breaking over the boulders along Pondicherry’s Rock Beach'],
 serenity:['Serenity Beach','Fishing boats and greenery at Serenity Beach in the morning'],
 eden:['Eden Beach','Palm trees at Eden Beach in Chinna Veerampattinam'],
 paradise:['Paradise Beach','Sand and sea at Paradise Beach, Pondicherry'],
 river:['Ariyankuppam River','View over the Ariyankuppam River in Pondicherry'],
 boats:['Chunnambar Boat House','Building at the Chunnambar Boat House complex'],
 night:['Promenade after dark','Lit waterfront at the Pondicherry Promenade after dark'],
 hyderabad:['Hyderabad','Charminar in Hyderabad'],
 twilight:['Pondicherry waterfront at night','Lights along the Pondicherry waterfront at night'],
 street:['French Quarter','Street corner in Pondicherry’s French Quarter'],
 backwater:['Chunnambar at sunset','Sunset at Chunnambar'],
 spot:['THE SPOT','The Spot café on Pondicherry’s beach road'],
 yellow:['Yellow doorway, White Town','A blue gate framed by yellow walls in Pondicherry’s French Quarter']
};
const places=[
 ['temple','Arunachaleswarar Temple','Tiruvannamalai, Tamil Nadu','Gopurams rise above a Shiva temple at the foot of Arunachala. This is where the trip slows down.','Darshan · Temple architecture · Photos where permitted','Arunachaleswarar Temple Tiruvannamalai','Arunachalam','center 56%'],
 ['hill','Arunachala Hill / Girivalam','Tiruvannamalai, Tamil Nadu','A roughly 14 km walk around Arunachala Hill, with eight traditional Lingam stops along the way.','Walk together · Allow about 3–5 hours depending on pace and stops','Arunachala Girivalam Route Tiruvannamalai','Arunachalam','center 45%'],
 ['white','French Colony / White Town','White Town, Pondicherry','Yellow façades, shade trees and bougainvillea make this a neighborhood for wandering, not rushing.','Heritage streets · Photos and reels · Cafés and bakeries','White Town Puducherry','White Town','center 51%'],
 ['rock','Rock Beach / Promenade','White Town waterfront, Pondicherry','Watch the Bay of Bengal break against the rocks. This is a promenade walk, not a sandy swimming beach.','Ocean views · Evening walk · Sunset photos','Rock Beach Puducherry','White Town','center 54%'],
 ['serenity','Serenity Beach','Kottakuppam, north of central Pondicherry','A quieter shoreline for a morning by the sea, with fishing boats along the sand.','Sunrise photography · Shoreline walk · Time to slow down','Serenity Beach Puducherry','North-side beaches','center 60%'],
 ['eden','Eden Beach','Chinna Veerampattinam, south of Pondicherry','A beach stop for a walk and photos, with palms just back from the shore.','Sandy shoreline · Relax · Photography','Eden Beach Chinna Veerampattinam','South-side & boating','center 43%'],
 ['paradise','Paradise Beach','Chunnambar side, Pondicherry','Golden sand on the far side of the backwater. Keep it optional if the day gets tight.','Boat via Chunnambar · Beach games · Photos','Paradise Beach Puducherry','South-side & boating','center 54%'],
 ['river','Local Mangrove Boat Tour','Ariyankuppam area, Pondicherry','A local backwater outing through green mangrove channels. Pichavaram is a separate, longer excursion.','Confirm boarding point, route, price and availability with the operator','Ariyankuppam mangrove boat tour Puducherry','South-side & boating','center 54%'],
 ['boats','Chunnambar Boat House','Chunnambar backwaters, Pondicherry','A starting point for time on the backwaters and a boat trip towards Paradise Beach.','Boat ride · Backwater views · Paradise Beach if time allows','Chunnambar Boat House Puducherry','South-side & boating','center 46%'],
 ['night','Pondicherry After Sunset','White Town and the promenade, Pondicherry','The second half of the day belongs to warm street lights, a good meal and a last walk by the sea.','Mission Street · Nehru Street · White Town cafés · Rock Beach','Promenade Beach Puducherry','White Town','center 50%']
];
const mapLink=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const directionLink=q=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);
const path=id=>'/img/'+id+'.webp';
const img=(id,extra='')=>'<img loading="lazy" src="'+path(id)+'" alt="'+images[id][1]+'" '+extra+'>';
const card=p=>'<article class="place"><div class="motion-frame"><div class="bubble-surface"><button type="button" class="bubble-photo" aria-label="Bounce the '+p[1]+' photo">'+img(p[0],'style="object-position:'+p[7]+'"')+'<span class="tap-label" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="8" cy="12" r="4"/><circle cx="14.5" cy="5.5" r="2.5"/></svg>Tap to bounce</span></button><div class="place-body"><p class="eyebrow">'+p[2]+'</p><h3>'+p[1]+'</h3><p>'+p[3]+'</p><p>'+p[4]+'</p>'+(p[0]==='river'?'<p class="photo-note">Photo: Ariyankuppam River, not a verified tour launch point.</p>':'')+'<a class="under" target="_blank" rel="noopener noreferrer" href="'+mapLink(p[5])+'">View on Google Maps</a></div></div></div></article>';
function bindMenu(){
const menu=$('.menu');menu.addEventListener('click',()=>{const on=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!on));menu.setAttribute('aria-label',on?'Open navigation':'Close navigation');$('#nav').classList.toggle('open',!on);});
$('#nav').addEventListener('click',e=>{if(e.target.closest('a')&&menu.getAttribute('aria-expanded')==='true')menu.click();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});

}
const storySlugs={temple:'arunachaleswarar-temple',hill:'girivalam',white:'white-town',rock:'rock-beach',serenity:'serenity-beach',eden:'eden-beach',paradise:'paradise-beach',river:'mangrove-boat-tour',boats:'chunnambar-boat-house',night:'after-dark'};
const storyId=id=>storySlugs[id];
const storyHref=id=>'/'+(['temple','hill'].includes(id)?'arunachalam':'pondicherry')+'/#'+storyId(id);
return {images,places,img,path,mapLink,directionLink,card,bindMenu,storyId,storyHref};
})();
