(function () {
  /* ---------- LIVE TABS HEADER SWAPPING ENGINE ---------- */
  const tabs = document.querySelectorAll('.nav-tab');
  const pages = document.querySelectorAll('.page-view');

  function resetActiveViews() {
    pages.forEach(p => p.classList.remove('active'));
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      resetActiveViews();
      document.getElementById(target).classList.add('active');
      window.scrollTo({ top: 0 });
    });
  });

  /* ---------- FOOTER VISITOR COUNTER (AWS API Gateway + Lambda + DynamoDB) ---------- */
  const visitorCountEl = document.getElementById('visitor-count');

  if (visitorCountEl) {
    const VISITOR_API_URL = 'https://mkpaevimj6.execute-api.us-east-1.amazonaws.com/visit';

    fetch(VISITOR_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        const count = typeof data?.count === 'number' ? data.count : null;
        visitorCountEl.textContent = count !== null
          ? `${count.toLocaleString()} visits`
          : '';
      })
      .catch(err => {
        console.warn('Visitor counter unavailable:', err);
        visitorCountEl.textContent = '';
      });
  }

  /* ---------- FOOTER COMPACT MOON THEME TOGGLER ---------- */
  const themeBtn = document.getElementById('theme-btn');
  
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  }

  const initialTheme = localStorage.getItem('portfolio-theme') || 'light';
  applyTheme(initialTheme);

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(current);
  });

  /* ---------- OVO-STYLIZED CONTRAST INVERTING ALBUMS ---------- */
  const albumData = {
    // ROW 1: Western Core
    'yyz': {
      code: 'YYZ',
      title: 'TORONTO',
      countLabel: '3 FRAMES',
      extendedLocation: 'Toronto / Canada (2020-2025)',
      photos: [
        { title: 'UNION STATION AT DUSK', detail: '35MM FILM' },
        { title: 'GARDINER EXPRESSWAY GRAIN', detail: 'PORTRA 400' },
        { title: 'LAKE ONTARIO HORIZON', detail: 'TRI-X 400' }
      ]
    },
    'zrh': {
      code: 'ZRH',
      title: 'ZÜRICH',
      countLabel: '3 FRAMES',
      extendedLocation: 'Zürich / Switzerland (2026)',
      photos: [
        { title: 'LIMMAT RIVER REFLECTIONS', detail: 'ILFORD HP5' },
        { title: 'ALTSTADT ALLEYWAYS', detail: 'CHROME' },
        { title: 'ALPS FROM THE DISTANCE', detail: 'RAW SHOT' }
      ]
    },
    'cdg': {
      code: 'CDG',
      title: 'PARIS',
      countLabel: '2 FRAMES',
      extendedLocation: 'Paris / France (2024)',
      photos: [
        { title: 'METRO LINE 6 VIEW', detail: 'PORTRA 160' },
        { title: 'SEINE UNDERPASS SHADOWS', detail: 'B&W GRAIN' }
      ]
    },
    // ROW 2: Asia Hubs (Middle Position)
    'cok': {
      code: 'COK',
      title: 'KOCHI',
      countLabel: '3 FRAMES',
      extendedLocation: 'Kochi / India (2025)',
      photos: [
        { title: 'CHINESE FISHING NETS SUNSET', detail: 'PORTRA 400' },
        { title: 'FORT KOCHI BACKWATERS', detail: '35MM GLASS' },
        { title: 'MATTANCHERRY ALLEYWAYS', detail: 'TRI-X 400' }
      ]
    },
    'bkk': {
      code: 'BKK',
      title: 'BANGKOK',
      countLabel: '3 FRAMES',
      extendedLocation: 'Bangkok / Thailand (2025)',
      photos: [
        { title: 'CHAO PHRAYA BOAT BLUR', detail: 'SHUTTER DRAG' },
        { title: 'WAT ARUN SPIRES MORNING', detail: 'FUJI CHROME' },
        { title: 'YAOWARAT ROAD NIGHT NEON', detail: 'CINESTILL 800T' }
      ]
    },
    'sin': {
      code: 'SIN',
      title: 'SINGAPORE',
      countLabel: '3 FRAMES',
      extendedLocation: 'Singapore (2025)',
      photos: [
        { title: 'MARINA BAY LIGHT TRAILS', detail: 'RAW SHOT' },
        { title: 'SUPER-TREE CANOPY GEOMETRY', detail: 'PORTRA 160' },
        { title: 'CHINATOWN SHOPHOUSE LINES', detail: '35MM CINESTILL' }
      ]
    },
    // ROW 3: Italy Collective (Bottom Position)
    'fco': {
      code: 'FCO',
      title: 'ROME',
      countLabel: '3 FRAMES',
      extendedLocation: 'Rome / Italy (2024)',
      photos: [
        { title: 'TRASTEVERE ALLEY LIGHT', detail: 'KODAK ULTRAMAX' },
        { title: 'COLOSSEUM SHADOW LINES', detail: 'B&W GRAIN' },
        { title: 'TIBER RIVER DUSK', detail: 'PORTRA 160' }
      ]
    },
    'flr': {
      code: 'FLR',
      title: 'FLORENCE',
      countLabel: '3 FRAMES',
      extendedLocation: 'Florence / Italy (2024)',
      photos: [
        { title: 'DUOMO OVERLOOK PANORAMA', detail: '35MM CHROME' },
        { title: 'PONTE VECCHIO REFLECTIONS', detail: 'PORTRA 400' },
        { title: 'TUSCAN HILLSIDE HAZE', detail: 'GOLD 200' }
      ]
    },
    'psa': {
      code: 'PSA',
      title: 'PISA',
      countLabel: '2 FRAMES',
      extendedLocation: 'Pisa / Italy (2024)',
      photos: [
        { title: 'PIAZZA DEI MIRACOLI ARCHES', detail: 'ILFORD HP5' },
        { title: 'ARNO RIVERSTONE GEOMETRY', detail: 'RAW SHOT' }
      ]
    }
  };

  const albumDirectory = document.getElementById('album-directory');
  const albumViewPage = document.getElementById('album-view');
  const galleryContainer = document.getElementById('gallery-container');
  const backBtn = document.getElementById('back-to-albums');

  // Inject Album Collection Cards into Main Page View
  albumDirectory.innerHTML = '';
  Object.keys(albumData).forEach(key => {
    const item = albumData[key];
    const coverSrc = item.cover || item.photos.find(p => p.src)?.src;
    const frameContent = coverSrc
      ? `<img src="${coverSrc}" alt="${item.title} cover" loading="lazy">`
      : `<span class="airport-code-display">${item.code}</span>`;
    const card = document.createElement('div');
    card.className = 'album-card';
    card.innerHTML = `
      <div class="ovo-frame">
        ${frameContent}
      </div>
      <div class="ovo-label-group">
        <span class="primary-title">${item.title}</span>
        <span class="secondary-count">${item.countLabel}</span>
      </div>
    `;
    
    card.addEventListener('click', () => openAlbumPage(key));
    albumDirectory.appendChild(card);
  });

  function openAlbumPage(key) {
    const album = albumData[key];
    document.getElementById('current-album-title').textContent = album.title;
    document.getElementById('current-album-meta').textContent = album.extendedLocation;
    
    galleryContainer.innerHTML = ''; 
    
    album.photos.forEach((photo, index) => {
      const element = document.createElement('div');
      element.className = 'ovo-photo-card';
      const frameContent = photo.src
        ? `<img src="${photo.src}" alt="${photo.title}" loading="lazy">`
        : `<span class="airport-code-display" style="font-size:1.2rem; opacity:0.25;">${album.code}</span>`;
      element.innerHTML = `
        <div class="ovo-frame">
          ${frameContent}
        </div>
        <div class="ovo-label-group">
          <span class="primary-title">${photo.title}</span>
          <span class="secondary-count">${photo.detail}</span>
        </div>
      `;
      element.addEventListener('click', () => openLightbox(key, index));
      galleryContainer.appendChild(element);
    });

    resetActiveViews();
    albumViewPage.classList.add('active');
    window.scrollTo({ top: 0 });
  }

  backBtn.addEventListener('click', () => {
    resetActiveViews();
    document.getElementById('creating').classList.add('active');
  });

  /* ---------- PHOTO LIGHTBOX (enlarge + arrow navigation) ---------- */
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxCode = document.getElementById('lightbox-code');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDetail = document.getElementById('lightbox-detail');
  const lightboxPosition = document.getElementById('lightbox-position');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeLightboxAlbumKey = null;
  let activeLightboxIndex = 0;

  function renderLightbox() {
    const album = albumData[activeLightboxAlbumKey];
    const photo = album.photos[activeLightboxIndex];
    const lightboxFrame = lightbox.querySelector('.lightbox-frame');

    if (photo.src) {
      lightboxFrame.innerHTML = `<img src="${photo.src}" alt="${photo.title}">`;
    } else {
      lightboxFrame.innerHTML = `<span class="lightbox-code" id="lightbox-code">${album.code}</span>`;
    }
    lightboxTitle.textContent = photo.title;
    lightboxDetail.textContent = photo.detail;
    lightboxPosition.textContent = `${activeLightboxIndex + 1} / ${album.photos.length}`;
  }

  function openLightbox(albumKey, index) {
    activeLightboxAlbumKey = albumKey;
    activeLightboxIndex = index;
    renderLightbox();
    lightbox.classList.add('active');
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
  }

  function showPrevPhoto() {
    const total = albumData[activeLightboxAlbumKey].photos.length;
    activeLightboxIndex = (activeLightboxIndex - 1 + total) % total;
    renderLightbox();
  }

  function showNextPhoto() {
    const total = albumData[activeLightboxAlbumKey].photos.length;
    activeLightboxIndex = (activeLightboxIndex + 1) % total;
    renderLightbox();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrevPhoto);
  lightboxNext.addEventListener('click', showNextPhoto);

  // Click on the dark backdrop (not the content itself) also closes it
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard support while the lightbox is open
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevPhoto();
    if (e.key === 'ArrowRight') showNextPhoto();
  });

  /* ---------- MOVIES BY WATCH YEAR CHRONOLOGY ---------- */
  const movieWatchLog = [
    {
      year: "2026",
      entries: [
        { title: 'Parasite', dir: 'Bong Joon-ho', score: 9.4 },
        { title: 'The Prestige', dir: 'Christopher Nolan', score: 9.1 },
        { title: 'Spirited Away', dir: 'Hayao Miyazaki', score: 8.8 }
      ]
    },
    {
      year: "2025",
      entries: [
        { title: 'Anatomy of a Fall', dir: 'Justine Triet', score: 8.5 },
        { title: 'Under the Silver Lake', dir: 'David Robert Mitchell', score: 5.4 },
        { title: 'The Room', dir: 'Tommy Wiseau', score: 2.1 }
      ]
    }
  ];

  function getRatingTierClass(score) {
    if (score >= 7.0) return 'tier-high'; // Green range
    if (score >= 4.0) return 'tier-mid';  // Yellow range
    return 'tier-low';                    // Red range
  }

  const movieListContainer = document.getElementById('movie-list');
  movieListContainer.innerHTML = ''; 

  movieWatchLog.forEach(group => {
    const yearSection = document.createElement('div');
    yearSection.className = 'year-group';
    
    const yearHeader = document.createElement('div');
    yearHeader.className = 'year-label';
    yearHeader.textContent = group.year;
    yearSection.appendChild(yearHeader);

    group.entries.forEach((movie, i) => {
      const row = document.createElement('div');
      row.className = 'movie-row';
      
      const tierClass = getRatingTierClass(movie.score);
      const formattedIndex = String(i + 1).padStart(2, '0');
      
      row.innerHTML = `
        <span class="movie-idx">${formattedIndex}</span>
        <span class="movie-name">${movie.title} <span class="movie-dir">by ${movie.dir}</span></span>
        <span class="movie-score ${tierClass}">${movie.score.toFixed(1)}</span>
      `;
      yearSection.appendChild(row);
    });

    movieListContainer.appendChild(yearSection);
  });
})();