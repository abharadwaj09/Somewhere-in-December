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
        ['white','4:30–5:15 PM · Explore the heritage streets and take photos after check-in and scooter pickup.'],
        ['rock','5:15–7:00 PM · Walk the promenade and stay for sunset and twilight.'],
        ['night','7:00–10:30 PM · Café hopping, dinner and nightlife.']
      ]
    },
    {
      date:'Dec 13',
      title:'Beaches and backwaters',
      stops:[
        ['serenity','6:00–7:30 AM · Watch the sunrise at Serenity Beach.'],
        ['river','10:00–11:30 AM · Take the local mangrove boat tour around Ariyankuppam.'],
        ['eden','1:00–4:00 PM · Spend the afternoon at Eden Beach before returning to the city.']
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
