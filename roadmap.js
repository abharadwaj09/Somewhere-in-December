'use strict';

(() => {
  const {places,placeHref} = DecemberPlaces;
  const route = [
    {
      date:'Dec 11',
      title:'Arunachalam',
      stops:[
        ['temple','Start with darshan and leave time for the queue.'],
        ['hill','Walk the roughly 14 km circuit after darshan. Allow 3–5 hours with breaks.']
      ]
    },
    {
      date:'Dec 12',
      title:'White Town and the seafront',
      stops:[
        ['white','Check in nearby, then explore the heritage streets on foot.'],
        ['rock','Watch the sunset colours and twilight from the rocky promenade.'],
        ['night','Finish with dinner, cafés, or snacks around Mission and Nehru streets.']
      ]
    },
    {
      date:'Dec 13',
      title:'Beaches and backwaters',
      stops:[
        ['serenity','Watch the sunrise at Serenity Beach before heading south.'],
        ['river','Take the local mangrove forest boat tour around Ariyankuppam.'],
        ['eden','Finish the Pondicherry visit at Eden Beach.']
      ]
    }
  ];

  const names = new Map(places.map(([key,name]) => [key,name]));
  let start = 1;
  document.querySelector('#roadmap-days').innerHTML = route.map(({date,title,stops}) => {
    const listStart = start;
    start += stops.length;
    const list = stops.map(([key,note]) => `
      <li><a href="${placeHref(key)}">${names.get(key)}</a><p>${note}</p></li>`).join('');
    return `
      <section class="roadmap-day">
        <header><p class="eyebrow">${date}</p><h3>${title}</h3></header>
        <ol start="${listStart}">${list}</ol>
      </section>`;
  }).join('');
})();
