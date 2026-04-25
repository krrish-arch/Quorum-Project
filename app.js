/* ══════════════════════════════════════════════
   PROJECT QUORUM — APP.JS
   ══════════════════════════════════════════════ */

/* ── Film Library (30+ entries) ── */
const FILM_LIBRARY = [
  { id:1,  title:"Dune: Part Two",       genre:"Sci-Fi",    runtime:166, year:2024, emoji:"🏜️", synopsis:"Paul Atreides unites with Chani and the Fremen to wage war against the conspirators who destroyed his family." },
  { id:2,  title:"Oppenheimer",          genre:"Drama",     runtime:180, year:2023, emoji:"☢️", synopsis:"The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II." },
  { id:3,  title:"Poor Things",          genre:"Fantasy",   runtime:141, year:2023, emoji:"⚡", synopsis:"A young woman is brought back to life and embarks on an adventure across Europe." },
  { id:4,  title:"Inception",            genre:"Sci-Fi",    runtime:148, year:2010, emoji:"🌀", synopsis:"A thief who steals corporate secrets enters the subconscious of his targets." },
  { id:5,  title:"The Batman",           genre:"Action",    runtime:176, year:2022, emoji:"🦇", synopsis:"Batman ventures into Gotham City's underworld when a sadistic killer leaves behind a series of cryptic clues." },
  { id:6,  title:"Everything Everywhere All at Once", genre:"Sci-Fi", runtime:139, year:2022, emoji:"🥯", synopsis:"An aging Chinese immigrant is swept up in an insane adventure where she must connect with parallel universe versions of herself." },
  { id:7,  title:"Parasite",             genre:"Thriller",  runtime:132, year:2019, emoji:"🏠", synopsis:"Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan." },
  { id:8,  title:"Interstellar",         genre:"Sci-Fi",    runtime:169, year:2014, emoji:"🪐", synopsis:"A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { id:9,  title:"The Grand Budapest Hotel", genre:"Comedy", runtime:99, year:2014, emoji:"🏨", synopsis:"A writer encounters the owner of an aging European hotel between the wars." },
  { id:10, title:"Mad Max: Fury Road",   genre:"Action",    runtime:120, year:2015, emoji:"🚗", synopsis:"In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler." },
  { id:11, title:"Whiplash",             genre:"Drama",     runtime:107, year:2014, emoji:"🥁", synopsis:"A young drummer enrolls at a cut-throat music conservatory where his teacher will stop at nothing to realize a student's potential." },
  { id:12, title:"Get Out",              genre:"Horror",    runtime:104, year:2017, emoji:"👁️", synopsis:"A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception grows to a terrifying revelation." },
  { id:13, title:"The Dark Knight",      genre:"Action",    runtime:152, year:2008, emoji:"🃏", synopsis:"Batman sets out to dismantle the remaining criminal organizations that plague Gotham City when the Joker emerges." },
  { id:14, title:"Arrival",             genre:"Sci-Fi",    runtime:116, year:2016, emoji:"🛸", synopsis:"A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world." },
  { id:15, title:"Knives Out",           genre:"Thriller",  runtime:130, year:2019, emoji:"🔪", synopsis:"A detective investigates the death of a patriarch of an eccentric, combative family." },
  { id:16, title:"Hereditary",           genre:"Horror",    runtime:127, year:2018, emoji:"👑", synopsis:"A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother." },
  { id:17, title:"Spirited Away",        genre:"Animation", runtime:125, year:2001, emoji:"🐉", synopsis:"During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and monsters." },
  { id:18, title:"The Shawshank Redemption", genre:"Drama", runtime:142, year:1994, emoji:"⛓️", synopsis:"Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency." },
  { id:19, title:"Pulp Fiction",         genre:"Thriller",  runtime:154, year:1994, emoji:"💼", synopsis:"The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in tales of violence and redemption." },
  { id:20, title:"The Revenant",         genre:"Drama",     runtime:156, year:2015, emoji:"🐻", synopsis:"A frontiersman on a fur trading expedition in the wilderness fights for survival after being mauled by a bear." },
  { id:21, title:"A Quiet Place",        genre:"Horror",    runtime:90,  year:2018, emoji:"🤫", synopsis:"A family struggles to survive in a post-apocalyptic world inhabited by blind monsters with an acute sense of hearing." },
  { id:22, title:"Inside Out",           genre:"Animation", runtime:95,  year:2015, emoji:"😂", synopsis:"After young Riley is uprooted from her Midwest life and moved to San Francisco, her emotions — Joy, Fear, Anger, Disgust and Sadness — conflict." },
  { id:23, title:"Blade Runner 2049",    genre:"Sci-Fi",    runtime:164, year:2017, emoji:"🤖", synopsis:"A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard." },
  { id:24, title:"The Menu",             genre:"Thriller",  runtime:107, year:2022, emoji:"🍽️", synopsis:"A young couple travels to a remote island to eat at an exclusive restaurant where the chef has prepared a tasting menu with some shocking surprises." },
  { id:25, title:"Tár",                  genre:"Drama",     runtime:158, year:2022, emoji:"🎻", synopsis:"Set in the international world of classical music, the film centers on Lydia Tár, a renowned composer-conductor." },
  { id:26, title:"Midsommar",            genre:"Horror",    runtime:148, year:2019, emoji:"🌻", synopsis:"A couple travels to Sweden to visit a rural hometown's fabled mid-summer festival. What begins as an idyllic retreat devolves into an increasingly violent journey." },
  { id:27, title:"The Favourite",        genre:"Drama",     runtime:120, year:2018, emoji:"🦢", synopsis:"In 18th century England, a frail Queen Anne occupies the throne while her close friend Lady Sarah governs the country in her stead." },
  { id:28, title:"Portrait of a Lady on Fire", genre:"Drama", runtime:122, year:2019, emoji:"🔥", synopsis:"On an isolated island in Brittany, a female painter is commissioned to do a wedding portrait of a young woman." },
  { id:29, title:"Nope",                 genre:"Sci-Fi",    runtime:130, year:2022, emoji:"👽", synopsis:"The residents of a lonely gulch in inland California bear witness to an uncanny and terrifying discovery." },
  { id:30, title:"The Witch",            genre:"Horror",    runtime:93,  year:2015, emoji:"🐐", synopsis:"A family in 1630s New England is torn apart by the forces of witchcraft, black magic and possession." },
  { id:31, title:"Annihilation",         genre:"Sci-Fi",    runtime:115, year:2018, emoji:"🌿", synopsis:"A biologist signs up for a dangerous, secret expedition where the laws of nature don't apply." },
  { id:32, title:"The Lighthouse",       genre:"Thriller",  runtime:109, year:2019, emoji:"🔦", synopsis:"Two lighthouse keepers try to maintain their sanity while living on a remote and mysterious New England island." },
  { id:33, title:"John Wick",            genre:"Action",    runtime:101, year:2014, emoji:"🔫", synopsis:"An ex-hit-man comes out of retirement to track down the gangsters that killed his dog and took everything from him." },
  { id:34, title:"The Matrix",           genre:"Action",    runtime:136, year:1999, emoji:"💊", synopsis:"A computer hacker learns from mysterious rebels about the true nature of his reality." },
  { id:35, title:"Die Hard",             genre:"Action",    runtime:132, year:1988, emoji:"🏢", synopsis:"An NYPD officer tries to save his wife and several others taken hostage by German terrorists." },
  { id:36, title:"Gladiator",            genre:"Action",    runtime:155, year:2000, emoji:"⚔️", synopsis:"A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family." },
  { id:37, title:"Superbad",             genre:"Comedy",    runtime:113, year:2007, emoji:"🍻", synopsis:"Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry." },
  { id:38, title:"The Hangover",         genre:"Comedy",    runtime:100, year:2009, emoji:"🐯", synopsis:"Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing." },
  { id:39, title:"Step Brothers",        genre:"Comedy",    runtime:98,  year:2008, emoji:"🥁", synopsis:"Two aimless middle-aged losers still living at home are forced against their will to become roommates." },
  { id:40, title:"Shaun of the Dead",    genre:"Comedy",    runtime:99,  year:2004, emoji:"🧟", synopsis:"A man's uneventful life is disrupted by the zombie apocalypse." }
];

/* ── TMDB Integration ── */
const TMDB_KEY = '2f55d320870e07605c795aa54d237895'; // 🔑 Get free key: themoviedb.org/settings/api
const TMDB_IMG = 'https://image.tmdb.org/t/p/w780'; // Upgraded to high-res for crisp, appealing images
const TMDB_IDS = {
  1:693134, 2:872585,  3:792307,  4:27205,  5:414906,  6:545611,
  7:496243, 8:157336,  9:120467, 10:76341,  11:244786, 12:419430,
  13:155,  14:329865, 15:546554, 16:493922, 17:129,    18:278,
  19:680,  20:281957, 21:447332, 22:150540, 23:335984, 24:593643,
  25:842783,26:530385, 27:506574, 28:601666, 29:762504, 30:310126,
  31:300668,32:503919, 33:245891, 34:603, 35:1560, 36:98, 37:8363,
  38:18785, 39:13374, 40:747
};
const posterCache = new Map(); // filmId -> full image URL

async function fetchPosters() {
  if (!TMDB_KEY || TMDB_KEY === 'YOUR_TMDB_API_KEY') return;
  try {
    await Promise.all(FILM_LIBRARY.map(film => {
      const tid = TMDB_IDS[film.id];
      if (!tid) return Promise.resolve();
      return fetch(`https://api.themoviedb.org/3/movie/${tid}?api_key=${TMDB_KEY}`)
        .then(r => r.ok ? r.json() : null)
        .then(d => { if (d && d.poster_path) posterCache.set(film.id, TMDB_IMG + d.poster_path); })
        .catch(() => {});
    }));
  } catch(e) {}
}

/* ── State ── */
let state = {
  participants: [],
  selectedGenre: 'all',
  currentParticipantIndex: 0,
  votes: {},        // { participantName: { filmId: 'yes'|'no'|'love' } }
  deck: [],         // array of film objects (filtered + shuffled, 15 cards)
  currentCardIndex: 0,
  topCardEl: null,
  dragging: false,
  startX: 0, startY: 0, currentX: 0, currentY: 0,
  removedWinner: null,
};

/* ── Utility ── */
const $ = id => document.getElementById(id);
const showScreen = id => {
  const el = $(id);
  if (!el) return;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  
  // Hide navbar "Get Started" on all pages except home
  const navBtn = $('nav-get-started-btn');
  if (navBtn) {
    navBtn.style.display = (id === 'screen-home') ? 'inline-block' : 'none';
  }
  
  // Navbar permanently visible on home AT TOP, hidden and pop-up on hover for others/scrolled
  updateNavbarVisibility(id);
};

const updateNavbarVisibility = (overrideId) => {
  const navbar = $('global-navbar');
  if (!navbar) return;
  
  const homeScreen = $('screen-home');
  const isHome = overrideId === 'screen-home' || (homeScreen && homeScreen.classList.contains('active'));
  const isScrolledDown = window.scrollY > 50;
  
  if (!isHome || isScrolledDown) {
    navbar.classList.add('navbar-hidden');
  } else {
    navbar.classList.remove('navbar-hidden');
    navbar.classList.remove('navbar-hovered');
  }
};
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

let toastTimeout;
const showToast = msg => {
  let toast = $('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
};

/* ════════════════════════════════════
   SCREEN 1 — SETUP
   ════════════════════════════════════ */
function initSetup() {
  // Theme Toggle
  const themeBtn = $('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
    });
  }

  // Home Screen Nav
  const goSetup = () => showScreen('screen-setup');
  if ($('nav-get-started-btn')) $('nav-get-started-btn').addEventListener('click', goSetup);
  if ($('hero-get-started-btn')) $('hero-get-started-btn').addEventListener('click', goSetup);

  // Global Navbar Links
  const scrollToHomeSection = (sectionId) => {
    showScreen('screen-home');
    setTimeout(() => {
      const el = $(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  if ($('nav-home-btn')) $('nav-home-btn').addEventListener('click', () => scrollToHomeSection('screen-home'));
  if ($('nav-brand-link')) $('nav-brand-link').addEventListener('click', () => scrollToHomeSection('screen-home'));
  if ($('nav-about-btn')) $('nav-about-btn').addEventListener('click', () => scrollToHomeSection('section-about'));
  if ($('nav-contact-btn')) $('nav-contact-btn').addEventListener('click', () => scrollToHomeSection('section-contact'));

  // Navbar Hover Pop-up Logic
  window.addEventListener('mousemove', (e) => {
    const navbar = $('global-navbar');
    if (navbar && navbar.classList.contains('navbar-hidden')) {
      if (e.clientY < 60) {
        navbar.classList.add('navbar-hovered');
      } else if (e.clientY > navbar.offsetHeight + 20) {
        navbar.classList.remove('navbar-hovered');
      }
    }
  });

  // ── 3D Home Scroll Logic ──
  const homeContainer = $('screen-home');
  const homeCards = document.querySelectorAll('.home-scroll-card');
  let scrollTicking = false;

  const onHomeScroll = () => {
    if (!homeContainer || !homeContainer.classList.contains('active') || homeCards.length === 0) return;
    
    homeCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const vh = window.innerHeight;
      
      // Start animation when top of card comes into view
      const start = vh;
      // End animation (fully flat) when top of card is at 40% of screen height
      const end = vh * 0.4;
      
      let progress = (start - rect.top) / (start - end);
      progress = Math.max(0, Math.min(1, progress));

      // rotateX: 20 -> 0, scale: 0.9 -> 1, translateY: -50px -> 0
      const rotateX = 20 - (progress * 20);
      const scale = 0.9 + (progress * 0.1);
      const translateY = -50 + (progress * 50);
      
      card.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
    });
  };

  const handleScroll = () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        onHomeScroll();
        updateNavbarVisibility();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll, { passive: true });
  document.addEventListener('scroll', handleScroll, { passive: true });
  document.body.addEventListener('scroll', handleScroll, { passive: true });
  
  if (homeContainer) {
    homeContainer.addEventListener('scroll', handleScroll, { passive: true });
  }
  
  // Ultimate Fallback: Ensure 3D scroll physics update constantly while on home screen
  setInterval(() => {
    if (homeContainer && homeContainer.classList.contains('active')) {
      onHomeScroll();
      updateNavbarVisibility();
    }
  }, 100);

  // Initial calculation after a tiny delay to ensure layout is done
  setTimeout(onHomeScroll, 100);

  renderParticipants();
  // Genre chips
  $('genre-chips').addEventListener('click', e => {
    const chip = e.target.closest('.genre-chip');
    if (!chip) return;
    document.querySelectorAll('.genre-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.selectedGenre = chip.dataset.genre;
  });
  $('add-participant-btn').addEventListener('click', addParticipant);
  $('start-session-btn').addEventListener('click', startSession);
  // Add 2 by default
  addParticipant(); addParticipant();
}

function addParticipant() {
  if (state.participants.length >= 5) return;
  state.participants.push('');
  renderParticipants();
}

function removeParticipant(idx) {
  state.participants.splice(idx, 1);
  renderParticipants();
}

function renderParticipants() {
  const list = $('participant-list');
  list.innerHTML = '';
  state.participants.forEach((name, i) => {
    const row = document.createElement('div');
    row.className = 'participant-row';
    row.innerHTML = `
      <input class="participant-input" type="text" placeholder="Participant ${i+1} name" value="${name}" maxlength="20" id="p-input-${i}" />
      <button class="remove-participant-btn" aria-label="Remove">✕</button>`;
    row.querySelector('.participant-input').addEventListener('input', e => {
      state.participants[i] = e.target.value.trim();
      validateSetup();
    });
    row.querySelector('.remove-participant-btn').addEventListener('click', () => removeParticipant(i));
    list.appendChild(row);
  });
  $('add-participant-btn').style.display = state.participants.length >= 5 ? 'none' : 'flex';
  validateSetup();
}

function validateSetup() {
  const filled = state.participants.filter(p => p.length > 0);
  $('start-session-btn').disabled = filled.length < 2;
}

function startSession() {
  // Only keep filled names
  state.participants = state.participants.filter(p => p.length > 0);
  state.votes = {};
  state.participants.forEach(p => { state.votes[p] = {}; });
  state.currentParticipantIndex = 0;
  state.removedWinner = null;
  
  showToast("Session Registered Successfully!");
  
  showHandoff();
}

/* ════════════════════════════════════
   SCREEN 2 — HANDOFF
   ════════════════════════════════════ */
function showHandoff() {
  const name = state.participants[state.currentParticipantIndex];
  const total = state.participants.length;
  const idx = state.currentParticipantIndex;
  if ($('handoff-name')) $('handoff-name').textContent = name;
  if ($('handoff-sub')) $('handoff-sub').textContent = `Participant ${idx+1} of ${total} — Your votes are private.`;
  showScreen('screen-handoff');
}

$('begin-voting-btn').addEventListener('click', () => {
  buildDeck();
  state.currentCardIndex = 0;
  showScreen('screen-voting');
  renderVotingScreen();
});

/* ════════════════════════════════════
   DECK BUILD
   ════════════════════════════════════ */
function buildDeck() {
  let pool = FILM_LIBRARY.filter(f => f.id !== (state.removedWinner?.id));
  
  if (state.selectedGenre !== 'all') {
    // Strictly enforce genre filtering
    pool = pool.filter(f => f.genre === state.selectedGenre);
  }
  
  // Shuffle and slice. If pool has fewer than 15 movies, it just uses all available ones for that genre!
  state.deck = shuffle(pool).slice(0, 15);
}

/* ════════════════════════════════════
   SCREEN 3 — VOTING
   ════════════════════════════════════ */
function renderVotingScreen() {
  const name = state.participants[state.currentParticipantIndex];
  if ($('voting-participant-name')) $('voting-participant-name').textContent = name;
  updateProgress();
  renderCardStack();
  // Button listeners (re-attach cleanly)
  $('btn-no').onclick   = () => triggerCardAnimation('no');
  $('btn-love').onclick = () => triggerCardAnimation('love');
  $('btn-yes').onclick  = () => triggerCardAnimation('yes');
}

function triggerCardAnimation(direction) {
  if (state.topCardEl) {
    state.topCardEl.classList.add(`flying-${direction}`);
    setTimeout(() => registerVote(direction), 300);
  } else {
    registerVote(direction);
  }
}

function updateProgress() {
  const cur = state.currentCardIndex + 1;
  const tot = state.deck.length;
  if ($('voting-progress-text')) $('voting-progress-text').textContent = `${Math.min(cur, tot)} / ${tot}`;
  if ($('voting-progress-bar')) $('voting-progress-bar').style.width = `${(state.currentCardIndex / tot) * 100}%`;
}

function renderCardStack() {
  const container = $('card-stack-container');
  container.innerHTML = '';
  // Show top 3 cards (top card + 2 behind)
  for (let offset = 2; offset >= 0; offset--) {
    const idx = state.currentCardIndex + offset;
    if (idx >= state.deck.length) continue;
    const film = state.deck[idx];
    const card = createCardEl(film);
    if (offset === 0) {
      card.classList.add('top-card');
      attachSwipeHandlers(card, film);
      state.topCardEl = card;
    } else if (offset === 1) {
      card.classList.add('back-card-1');
    } else {
      card.classList.add('back-card-2');
    }
    container.appendChild(card);
  }
}

function createCardEl(film) {
  const card = document.createElement('div');
  card.className = 'movie-card gpu'; // Force GPU layer
  card.dataset.id = film.id;
  const imgUrl = posterCache.get(film.id);
  card.innerHTML = `
    ${imgUrl
      ? `<img class="card-poster" src="${imgUrl}" alt="${film.title}" loading="lazy" decoding="async" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
         <div class="card-poster-placeholder" style="background:${genreColor(film.genre)};display:none">${film.emoji}</div>`
      : `<div class="card-poster-placeholder" style="background:${genreColor(film.genre)}">${film.emoji}</div>`
    }
    <div class="card-label card-label-yes">YES</div>
    <div class="card-label card-label-no">NO</div>
    <div class="card-label card-label-love">LOVE</div>
    <div class="card-body">
      <div class="card-title">${film.title}</div>
      <div class="card-meta">
        <span class="card-tag">${film.genre}</span>
        <span class="card-tag">${film.year}</span>
      </div>
    </div>`;
  return card;
}

function genreColor(genre) {
  const map = { 'Sci-Fi':'linear-gradient(135deg,#1a1a3e,#2d1b69)', Drama:'linear-gradient(135deg,#1a0a2e,#4a1942)', Action:'linear-gradient(135deg,#1a0a0a,#6b1a1a)', Comedy:'linear-gradient(135deg,#1a2a0a,#3a5a10)', Thriller:'linear-gradient(135deg,#0a1a2a,#0a3a5a)', Horror:'linear-gradient(135deg,#0a0a0a,#2a0a0a)', Animation:'linear-gradient(135deg,#1a1a0a,#5a4a0a)', Fantasy:'linear-gradient(135deg,#0a1a1a,#0a4a3a)' };
  return map[genre] || 'linear-gradient(135deg,#1a1a2a,#2a2a4a)';
}

/* ── Swipe Physics ── */
/* ── Swipe Physics Throttled ── */
function attachSwipeHandlers(card, film) {
  let startX, startY, lastX, lastY, velX = 0, velY = 0;
  let isDragging = false;
  let rafId = null;
  let dx = 0, dy = 0;

  const labels = {
    yes: card.querySelector('.card-label-yes'),
    no: card.querySelector('.card-label-no'),
    love: card.querySelector('.card-label-love')
  };

  const updateUI = () => {
    rafId = null;
    const rot = clamp(dx * 0.1, -20, 20);
    card.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg)`;
    
    // Smooth label opacity
    const absX = Math.abs(dx), absY = Math.abs(dy);
    if (dy < -50 && absY > absX) {
      labels.love.style.opacity = clamp((absY - 50) / 100, 0, 1);
      labels.yes.style.opacity = labels.no.style.opacity = 0;
    } else if (dx > 30) {
      labels.yes.style.opacity = clamp((dx - 30) / 100, 0, 1);
      labels.no.style.opacity = labels.love.style.opacity = 0;
    } else if (dx < -30) {
      labels.no.style.opacity = clamp((Math.abs(dx) - 30) / 100, 0, 1);
      labels.yes.style.opacity = labels.love.style.opacity = 0;
    } else {
      labels.yes.style.opacity = labels.no.style.opacity = labels.love.style.opacity = 0;
    }
  };

  const onStart = e => {
    isDragging = true;
    const pt = e.touches ? e.touches[0] : e;
    startX = lastX = pt.clientX;
    startY = lastY = pt.clientY;
    card.style.transition = 'none';
  };

  const onMove = e => {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();
    const pt = e.touches ? e.touches[0] : e;
    velX = pt.clientX - lastX;
    velY = pt.clientY - lastY;
    lastX = pt.clientX;
    lastY = pt.clientY;
    dx = pt.clientX - startX;
    dy = pt.clientY - startY;
    
    if (!rafId) rafId = requestAnimationFrame(updateUI);
  };

  const onEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    if (rafId) cancelAnimationFrame(rafId);

    const speed = Math.sqrt(velX * velX + velY * velY);
    if (dy < -100 || (dy < -50 && velY < -10)) {
      throwCard('love');
    } else if (dx > 120 || (dx > 50 && velX > 10)) {
      throwCard('yes');
    } else if (dx < -120 || (dx < -50 && velX < -10)) {
      throwCard('no');
    } else {
      card.style.transition = 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      card.style.transform = 'translate3d(0,0,0)';
      Object.values(labels).forEach(l => l.style.opacity = 0);
    }
  };

  card.addEventListener('mousedown', onStart);
  card.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('mouseup', onEnd);
  window.addEventListener('touchend', onEnd);

  function throwCard(direction) {
    card.classList.add(`flying-${direction}`);
    setTimeout(() => registerVote(direction), 300);
  }
}

function registerVote(direction) {
  if (state.currentCardIndex >= state.deck.length) return;
  const film = state.deck[state.currentCardIndex];
  const participant = state.participants[state.currentParticipantIndex];
  state.votes[participant][film.id] = direction;
  state.currentCardIndex++;

  if (state.currentCardIndex >= state.deck.length) {
    // This participant done
    state.currentParticipantIndex++;
    if (state.currentParticipantIndex >= state.participants.length) {
      // All done — countdown
      showScreen('screen-countdown');
      startCountdown();
    } else {
      showHandoff();
    }
  } else {
    updateProgress();
    setTimeout(() => renderCardStack(), 380);
  }
}

/* ════════════════════════════════════
   SCREEN 4 — COUNTDOWN
   ════════════════════════════════════ */
function startCountdown() {
  let n = 5;
  const numEl = $('countdown-number');
  numEl.textContent = n;
  spawnTickConfetti();
  
  const interval = setInterval(() => {
    n--;
    numEl.textContent = n;
    
    if (n > 0) {
      spawnTickConfetti();
    }
    
    if (n <= 0) {
      clearInterval(interval);
      computeAndShowResults();
    }
  }, 1000);
}

function spawnTickConfetti() {
  const container = $('confetti-container');
  const colors = ['#7c6af7','#f06292','#4dd0e1','#4ade80','#fbbf24','#f87171'];
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left:${40 + Math.random()*20}%;
      top:${30 + Math.random()*20}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${8+Math.random()*8}px;
      height:${8+Math.random()*8}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      animation-duration:${1+Math.random()*2}s;
    `;
    container.appendChild(el);
  }
  // clean up tick confetti quickly
  setTimeout(() => { container.innerHTML = ''; }, 1000);
}

/* ════════════════════════════════════
   SCORING
   ════════════════════════════════════ */
const VOTE_WEIGHT = { love: 3, yes: 1, no: 0 };

function computeScores() {
  const scores = {};
  FILM_LIBRARY.forEach(f => { scores[f.id] = 0; });
  state.participants.forEach(p => {
    const pv = state.votes[p] || {};
    Object.entries(pv).forEach(([fid, vote]) => {
      scores[fid] = (scores[fid] || 0) + (VOTE_WEIGHT[vote] || 0);
    });
  });
  // Only include films that appeared in at least one deck
  const voted = new Set();
  state.participants.forEach(p => Object.keys(state.votes[p] || {}).forEach(id => voted.add(Number(id))));
  return FILM_LIBRARY
    .filter(f => voted.has(f.id))
    .map(f => ({ ...f, score: scores[f.id] || 0 }))
    .sort((a, b) => b.score - a.score);
}

function computeAndShowResults() {
  const ranked = computeScores();
  showResultsScreen(ranked);
}

/* ════════════════════════════════════
   SCREEN 5 — RESULTS
   ════════════════════════════════════ */
function showResultsScreen(ranked) {
  showScreen('screen-results');
  const winner = ranked[0];

  // Winner card
  const wc = $('winner-card');
  const imgUrl = posterCache.get(winner.id);
  wc.innerHTML = `
    ${imgUrl 
      ? `<img class="winner-card-poster" src="${imgUrl}" alt="${winner.title}" />`
      : `<div class="winner-poster-placeholder" style="background:${genreColor(winner.genre)}">${winner.emoji}</div>`
    }
    <div class="winner-body">
      <div class="winner-film-title">${winner.title}</div>
      <div class="winner-film-meta">
        <span class="card-tag">${winner.genre}</span>
        <span class="card-tag">${winner.year}</span>
        <span class="card-tag">${winner.runtime}m</span>
      </div>
      <div class="winner-film-score">Consensus Score: <span class="score-badge">${winner.score}</span></div>
      <div class="winner-why">${generateWhy(winner)}</div>
    </div>`;

  // Hide breakdown initially
  const breakdownEl = document.querySelector('.results-breakdown-section');
  if (breakdownEl) breakdownEl.style.display = 'none';

  // Podium top 3
  const podium = $('podium-strip');
  podium.innerHTML = '';
  const medals = ['🥇','🥈','🥉'];
  const rankClass = ['rank-1','rank-2','rank-3'];
  ranked.slice(0, 3).forEach((f, i) => {
    const delta = i > 0 ? `−${ranked[0].score - f.score} pts` : 'Winner';
    podium.innerHTML += `
      <div class="podium-item ${rankClass[i]}">
        <div class="podium-rank">${medals[i]}</div>
        <div class="podium-name">${f.title}</div>
        <div class="podium-score">${f.score} pts</div>
        <div class="podium-delta" style="color:${i===0?'gold':'var(--text2)'}">${delta}</div>
      </div>`;
  });

  // Sentiment matrix
  renderSentimentMatrix(ranked);

  // All scores
  const maxScore = ranked[0]?.score || 1;
  const list = $('all-scores-list');
  list.innerHTML = '';
  ranked.forEach((f, i) => {
    const pct = maxScore > 0 ? (f.score / maxScore * 100) : 0;
    list.innerHTML += `
      <div class="score-row">
        <span class="score-row-rank">${i+1}</span>
        <div style="flex:1">
          <div class="score-row-name">${f.title}</div>
          <div class="score-row-genre">${f.genre} · ${f.year}</div>
        </div>
        <div class="score-row-bar-wrap"><div class="score-row-bar" style="width:${pct}%"></div></div>
        <span class="score-row-score">${f.score}</span>
      </div>`;
  });

  // Confetti
  spawnConfetti();

  // Reveal breakdown after a delay
  setTimeout(() => {
    if (breakdownEl) breakdownEl.style.display = 'flex';
  }, 2000);

  // Buttons
  $('btn-new-session').onclick = () => { 
    state = { participants:[], selectedGenre:'all', currentParticipantIndex:0, votes:{}, deck:[], currentCardIndex:0, topCardEl:null, dragging:false, startX:0, startY:0, currentX:0, currentY:0, removedWinner:null }; 
    initSetup(); 
    showScreen('screen-setup'); 
    window.scrollTo(0,0);
  };
  $('btn-rematch').onclick = () => {
    state.removedWinner = winner;
    state.currentParticipantIndex = 0;
    state.participants.forEach(p => { state.votes[p] = {}; });
    showHandoff();
    window.scrollTo(0,0);
  };
}

function renderSentimentMatrix(ranked) {
  const top8 = ranked.slice(0, 8);
  const matrix = $('sentiment-matrix');
  const voteEmoji = { love:'❤️', yes:'✓', no:'✕', undefined:'—' };
  let html = '<table class="matrix-table"><thead><tr><th>Film</th>';
  state.participants.forEach(p => { html += `<th>${p}</th>`; });
  html += '</tr></thead><tbody>';
  top8.forEach(f => {
    html += `<tr><td style="font-weight:600;white-space:nowrap">${f.emoji} ${f.title}</td>`;
    state.participants.forEach(p => {
      const v = (state.votes[p] || {})[f.id];
      const color = v === 'love' ? 'var(--love)' : v === 'yes' ? 'var(--yes)' : v === 'no' ? 'var(--no)' : 'var(--text2)';
      html += `<td class="vote-cell" style="color:${color}">${voteEmoji[v]}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  matrix.innerHTML = html;
}

function generateWhy(film) {
  const loveCount = state.participants.filter(p => state.votes[p]?.[film.id] === 'love').length;
  const yesCount  = state.participants.filter(p => state.votes[p]?.[film.id] === 'yes').length;
  const parts = [];
  if (loveCount > 0) parts.push(`${loveCount} participant${loveCount>1?'s':''} loved it`);
  if (yesCount > 0)  parts.push(`${yesCount} said yes`);
  return `Selected because ${parts.join(' and ')}. Its ${film.genre.toLowerCase()} themes and ${film.runtime < 110 ? 'tight runtime' : 'epic scope'} made it the group's top consensus pick.`;
}

/* ════════════════════════════════════
   CONFETTI
   ════════════════════════════════════ */
function spawnConfetti() {
  const container = $('confetti-container');
  container.innerHTML = '';
  const colors = ['#7c6af7','#f06292','#4dd0e1','#4ade80','#fbbf24','#f87171'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${6+Math.random()*8}px;
      height:${6+Math.random()*8}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      animation-duration:${2+Math.random()*3}s;
      animation-delay:${Math.random()*1.5}s;
    `;
    container.appendChild(el);
  }
  setTimeout(() => { container.innerHTML = ''; }, 6000);
}

/* ── Boot ── */
async function boot() {
  initCanvasBackground();
  initSetup();
  const ov = document.getElementById('loader-overlay');
  if (ov) ov.style.display = 'flex';
  await fetchPosters();
  if (ov) ov.style.display = 'none';
  showScreen('screen-home');
}

/* ════════════════════════════════════
   INTERACTIVE CANVAS BACKGROUND
   ════════════════════════════════════ */
function initCanvasBackground() {
  console.log("Initializing Quorum Background Animation...");
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  const spacing = 40; // Slightly larger spacing for cleaner look
  const strokeLength = 20; // Increased for much more visible movement
  
  let mouse = { x: -1000, y: -1000 };
  let currentBall = { x: 0, y: 0, vx: 0, vy: 0 };
  let isInitial = true;
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  
  window.addEventListener('mouseout', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    if (isInitial) {
      currentBall.x = width / 2;
      currentBall.y = height / 2;
      isInitial = false;
    }
  }

  function snapToGrid(px, py) {
    const nx = Math.round(px / spacing) * spacing;
    const ny = Math.round(py / spacing) * spacing;
    return { x: nx, y: ny };
  }
  
  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);
    
    const isDark = document.body.classList.contains('dark-theme');
    
    // Explicit background fill to ensure visibility over body color
    ctx.fillStyle = isDark ? '#222222' : '#FFFDF5';
    ctx.fillRect(0, 0, width, height);
    
    const foregroundColor = isDark ? '#ffffff' : '#000000';
    ctx.fillStyle = foregroundColor;
    
    // 1. Update Ball Position with Spring Physics
    let targetX = width / 2;
    let targetY = height / 2;
    
    if (mouse.x !== -1000) {
      const snapped = snapToGrid(mouse.x, mouse.y);
      targetX = snapped.x;
      targetY = snapped.y;
    }
    
    const ax = (targetX - currentBall.x) * 0.15;
    const ay = (targetY - currentBall.y) * 0.15;
    
    currentBall.vx += ax;
    currentBall.vy += ay;
    currentBall.vx *= 0.8;
    currentBall.vy *= 0.8;
    
    currentBall.x += currentBall.vx;
    currentBall.y += currentBall.vy;
    
    // 2. Draw Grid Dots Pointing AWAY from Ball
    const cols = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);
    
    for (let col = 0; col <= cols; col++) {
      for (let row = 0; row <= rows; row++) {
        const pointX = col * spacing;
        const pointY = row * spacing;
        const dx = currentBall.x - pointX;
        const dy = currentBall.y - pointY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 20) continue;

        const angle = Math.atan2(dy, dx);
        
        // Point AWAY from ball
        const drawX = pointX - Math.cos(angle) * strokeLength;
        const drawY = pointY - Math.sin(angle) * strokeLength;
        
        ctx.beginPath();
        ctx.arc(drawX, drawY, 2, 0, Math.PI * 2); // Larger dots
        ctx.fill();
      }
    }
    
    // 3. Draw the Ball itself (Visible dot following cursor)
    ctx.beginPath();
    ctx.arc(currentBall.x, currentBall.y, 5, 0, Math.PI * 2); // Larger ball
    ctx.fill();
  }
  
  window.addEventListener('resize', resize);
  resize();
  animate();
}

boot();
