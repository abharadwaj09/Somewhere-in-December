'use strict';

const DecemberDirectory = (() => {
  const {img,path,images,mapLink,placeSlug,placeHref} = DecemberPlaces;

  function mountCards(host, places, heading = 'h4') {
    host.innerHTML = places.map(([key, name, location, description,,,, focalPoint]) => `
      <li class="destination-item" id="${placeSlug(key)}">
        <a class="destination-card" href="${placeHref(key)}" aria-labelledby="card-${key}">
          <div class="destination-picture">${img(key, `style="object-position:${focalPoint}"`)}</div>
          <div class="destination-copy">
            <p class="eyebrow">${location}</p>
            <${heading} id="card-${key}">${name}</${heading}>
            <p>${description}</p>
            <span class="card-link">View guide</span>
          </div>
        </a>
      </li>`).join('');
  }

  function mountGuide(host, place) {
    if (!place) {
      host.innerHTML = '<h1>Place not found</h1><p>Choose a place from the destination directory.</p>';
      return;
    }
    const [key, name, location,,, mapQuery,, focalPoint] = place;
    const {about,highlights,plan,note,source:[sourceName,sourceUrl]} = DecemberDetails.profiles[key];
    const activities = highlights.map(activity => `<li>${activity}</li>`).join('');
    document.title = `${name} | Somewhere in December`;
    host.innerHTML = `
      <article class="destination-guide" aria-labelledby="place-title">
        <div class="guide-head">
          <div class="guide-picture">
            <img src="${path(key)}" alt="${images[key][1]}" style="object-position:${focalPoint}" fetchpriority="high">
          </div>
          <header class="guide-summary">
            <p class="eyebrow">${location}</p>
            <h1 id="place-title">${name}</h1>
            <p>${about}</p>
            <a class="pill dark" href="${mapLink(mapQuery)}" target="_blank" rel="noopener noreferrer">
              ${key === 'river' ? 'Search the area on Maps' : 'View on Google Maps'}
            </a>
          </header>
        </div>
        <div class="guide-body">
          <section><h2>What to see and do</h2><ul>${activities}</ul></section>
          <aside class="guide-notes" aria-label="Visit notes">
            <h2>Where it fits in our trip</h2><p>${plan}</p>
            <h2>Before you go</h2><p>${note}</p>
            <a class="under" href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${sourceName}</a>
          </aside>
        </div>
      </article>`;
  }

  function restorePlaceLink() {
    // Card markup can be inserted after the browser's first anchor lookup.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.destination-item')) {
      target.scrollIntoView({block:'start',behavior:'instant'});
    }
  }

  return {mountCards, mountGuide, restorePlaceLink};
})();

const regionDirectory = document.querySelector('#region-places');
const individualGuide = document.querySelector('#individual-place');

if (regionDirectory) {
  const {places,bindMenu,placeSlug,placeHref} = DecemberPlaces;
  const local = document.body.dataset.destination === 'arunachalam' ? places.slice(0,2) : places.slice(2);
  const legacyStop = local.find(([key]) => '#' + placeSlug(key) === location.hash);
  if (legacyStop) {
    location.replace(placeHref(legacyStop[0]));
  } else {
    bindMenu();
    const extras = document.querySelector('#region-extra-places');
    DecemberDirectory.mountCards(regionDirectory,local.filter(place => place[6] !== 'Extra places'),'h3');
    if (extras) DecemberDirectory.mountCards(extras,local.filter(place => place[6] === 'Extra places'),'h3');
  }
}

if (individualGuide) {
  const {places,bindMenu,placeSlug} = DecemberPlaces;
  bindMenu();
  const requested = new URLSearchParams(location.search).get('stop');
  DecemberDirectory.mountGuide(individualGuide,places.find(([key]) => placeSlug(key) === requested));
}
