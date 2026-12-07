'use strict';

const DecemberDirectory = (() => {
  const {img,mapLink,storyId,storyHref} = DecemberPlaces;
  const {profiles} = DecemberDetails;

  function mountCards(host, places) {
    host.innerHTML = places.map(([key, name, location, description,,,, focalPoint]) => `
      <li class="destination-item" id="${storyId(key)}">
        <a class="destination-card" href="${storyHref(key)}" aria-labelledby="card-${key}">
          <div class="destination-picture">${img(key, `style="object-position:${focalPoint}"`)}</div>
          <div class="destination-copy">
            <p class="eyebrow">${location}</p>
            <h4 id="card-${key}">${name}</h4>
            <p>${description}</p>
            <span class="card-link">View guide</span>
          </div>
        </a>
      </li>`).join('');
  }

  function mountGuides(host, places) {
    const links = places.map(([key, name]) => `<li><a href="#${storyId(key)}">${name}</a></li>`).join('');
    const guides = places.map(([key, name, location,,, mapQuery,, focalPoint]) => {
      const {about,highlights,plan,note,source:[sourceName,sourceUrl]} = profiles[key];
      const slug = storyId(key);
      const activities = highlights.map(activity => `<li>${activity}</li>`).join('');
      return `
        <article class="destination-guide" id="${slug}" tabindex="-1" aria-labelledby="${slug}-title">
          <div class="guide-head">
            <div class="guide-picture">${img(key, `style="object-position:${focalPoint}"`)}</div>
            <header class="guide-summary">
              <p class="eyebrow">${location}</p>
              <h3 id="${slug}-title">${name}</h3>
              <p>${about}</p>
              <a class="pill dark" href="${mapLink(mapQuery)}" target="_blank" rel="noopener noreferrer">
                ${key === 'river' ? 'Search the area on Maps' : 'View on Google Maps'}
              </a>
            </header>
          </div>
          <div class="guide-body">
            <div><h4>What to see and do</h4><ul>${activities}</ul></div>
            <aside class="guide-notes" aria-label="Visit notes">
              <h4>Where it fits in our trip</h4><p>${plan}</p>
              <h4>Before you go</h4><p>${note}</p>
              <a class="under" href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${sourceName}</a>
            </aside>
          </div>
        </article>`;
    }).join('');
    host.innerHTML = `
      <nav class="guide-index" aria-label="Places in this destination">
        <ul>${links}</ul>
      </nav>
      <div class="guide-list">${guides}</div>`;
  }

  function restorePlaceLink() {
    // The guide markup is inserted after the first browser anchor lookup on some devices.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.destination-guide, .destination-item')) {
      target.scrollIntoView({block:'start',behavior:'instant'});
    }
  }

  return {mountCards, mountGuides, restorePlaceLink};
})();

if (document.body.dataset.destination) {
  const {places,bindMenu} = DecemberPlaces;
  const local = document.body.dataset.destination === 'arunachalam' ? places.slice(0,2) : places.slice(2);
  bindMenu();
  DecemberDirectory.mountGuides(document.querySelector('#place-guides'),local);
  DecemberDirectory.restorePlaceLink();
}
