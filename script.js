// Helpers
const q = (s, r = document) => r.querySelector(s);
const qa = (s, r = document) => [...r.querySelectorAll(s)];

window.addEventListener("DOMContentLoaded", () => {
  // Activate current nav link
  const here = document.body.dataset.page || "home";
  qa('nav a[data-nav]').forEach(a => {
    if(a.dataset.nav === here) a.classList.add('active');
  });

  // Mobile toggle
  const btn = q('.menu-btn');
  const nav = q('.nav');
  btn?.addEventListener('click', () => nav.classList.toggle('show'));

  // Page-specific rendering
  const page = document.body.dataset.page;
  if(page === 'teams'){ renderTeams(); }
  if(page === 'fixtures'){ renderFixtures(); }
});

// ===== Teams render =====
function renderTeams(){
  if(!window.TEAMS) return;
  const sections = [
    ['first','First Team'],
    ['second','Second Team'],
    ['third','Third Team'],
    ['u20','Under 20 Team'],
  ];
  sections.forEach(([key, label]) => {
    const wrap = q(`#${key}-players`);
    if(!wrap) return;
    const players = (TEAMS[key] || []);
    wrap.innerHTML = players.map(p => `
      <article class="card player">
        <img src="${p.photo}" alt="${p.name}">
        <div class="pad">
          <span class="badge">${label}</span>
          <h4>${p.name} <span class="num">#${p.number ?? ''}</span></h4>
          <div class="pos">${p.position || ''}</div>
        </div>
      </article>
    `).join('');
  });
}

// ===== Fixtures render =====
function renderFixtures(){
  if(!window.FIXTURES) return;
  const up = q('#upcoming-body');
  const past = q('#results-body');

  up.innerHTML = FIXTURES.upcoming.map(f => row(f)).join('');
  past.innerHTML = FIXTURES.results.map(f => row(f)).join('');

  function row(f){
    return `<tr>
      <td>${f.date}</td>
      <td>${f.team}</td>
      <td>${f.opponent}</td>
      <td>${f.venue}</td>
      <td>${f.time || '-'}</td>
      <td>${f.score || '-'}</td>
    </tr>`;
  }
}
