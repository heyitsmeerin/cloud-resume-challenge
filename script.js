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
    'zrh': {
      code: 'ZRH',
      title: 'ZÜRICH',
      countLabel: '8 FRAMES',
      extendedLocation: 'Zürich / Switzerland (2025)',
      photos: [
        { title: 'RHINE FALLS', detail: '47.6774° N, 8.6149° E', src: 'Pictures/ZRH/IMG_0927.jpeg' },
        { title: 'UETLIBERG TOWER', detail: '47.3511° N, 8.4907° E', src: 'Pictures/ZRH/IMG_0960.jpeg' },
        { title: 'MISTY VALLEY VIEW', detail: '47.3494° N, 8.4922° E', src: 'Pictures/ZRH/IMG_0964.jpeg' },
        { title: 'UETLIBERGBAHN TRAIN', detail: '47.3519° N, 8.4874° E', src: 'Pictures/ZRH/IMG_0976.jpeg' },
        { title: 'SINGING CHRISTMAS TREE', detail: '47.3751° N, 8.5395° E', src: 'Pictures/ZRH/IMG_0987.jpeg' },
        { title: 'CHRISTMAS MARKET TREE', detail: '47.3660° N, 8.5459° E', src: 'Pictures/ZRH/IMG_1005.jpeg' },
        { title: 'ZÜRICH OPERA HOUSE STEPS', detail: '47.3653° N, 8.5463° E', src: 'Pictures/ZRH/IMG_1009.jpeg' },
        { title: 'ZÜRICH OPERA HOUSE', detail: '47.3654° N, 8.5466° E', src: 'Pictures/ZRH/IMG_1010.jpeg' }
      ]
    },
    'cdg': {
      code: 'CDG',
      title: 'PARIS',
      countLabel: '34 FRAMES',
      extendedLocation: 'Paris / France (2025)',
      photos: [
        { title: 'EIFFEL TOWER FROM BELOW', detail: '48.8589° N, 2.2936° E', src: 'Pictures/CDG/IMG_1491.jpeg' },
        { title: 'HOLIDAY FACADE LIGHTS', detail: '48.8668° N, 2.3064° E', src: 'Pictures/CDG/IMG_1513.jpeg' },
        { title: 'ILLUMINATED TREE AVENUE', detail: '48.8670° N, 2.3064° E', src: 'Pictures/CDG/IMG_1516.jpeg' },
        { title: 'PARIS METRO SIGN AT NIGHT', detail: '48.8685° N, 2.3095° E', src: 'Pictures/CDG/IMG_1518.jpeg' },
        { title: 'NOTRE-DAME AT DUSK', detail: '48.8535° N, 2.3486° E', src: 'Pictures/CDG/IMG_1528.jpeg' },
        { title: 'CATHEDRAL VAULTED NAVE', detail: '48.8533° N, 2.3490° E', src: 'Pictures/CDG/IMG_1542.jpeg' },
        { title: 'SEINE RIVER SUNSET', detail: '48.8533° N, 2.3471° E', src: 'Pictures/CDG/IMG_1548.jpeg' },
        { title: 'LEFT BANK INTERSECTION', detail: '48.8533° N, 2.3470° E', src: 'Pictures/CDG/IMG_1551.jpeg' },
        { title: 'SAINTE-CHAPELLE STAINED GLASS', detail: '48.8553° N, 2.3444° E', src: 'Pictures/CDG/IMG_1564.jpeg' },
        { title: 'GOTHIC STAINED GLASS APSE', detail: '48.8554° N, 2.3450° E', src: 'Pictures/CDG/IMG_1566.jpeg' },
        { title: 'STARRY VAULTED CEILING', detail: '48.8554° N, 2.3450° E', src: 'Pictures/CDG/IMG_1567.jpeg' },
        { title: 'LOUVRE GLASS PYRAMID', detail: '48.8615° N, 2.3360° E', src: 'Pictures/CDG/IMG_1572.jpeg' },
        { title: 'LOUVRE PAVILION FACADE', detail: '48.8611° N, 2.3349° E', src: 'Pictures/CDG/IMG_1580.jpeg' },
        { title: 'WINGED VICTORY OF SAMOTHRACE', detail: '48.8602° N, 2.3366° E', src: 'Pictures/CDG/IMG_1589.jpeg' },
        { title: 'FRAMED CEILING PAINTING', detail: '48.8599° N, 2.3370° E', src: 'Pictures/CDG/IMG_1592.jpeg' },
        { title: 'SCULPTED STONE CEILING', detail: '48.8598° N, 2.3368° E', src: 'Pictures/CDG/IMG_1593.jpeg' },
        { title: 'GALERIE D\'APOLLON CEILING', detail: '48.8597° N, 2.3365° E', src: 'Pictures/CDG/IMG_1594.jpeg' },
        { title: 'CIRCULAR RENAISSANCE PAINTING', detail: '48.8598° N, 2.3361° E', src: 'Pictures/CDG/IMG_1601.jpeg' },
        { title: 'GOLD-LEAF SAINT PANEL', detail: '48.8598° N, 2.3362° E', src: 'Pictures/CDG/IMG_1604.jpeg' },
        { title: 'ALTARPIECE WITH MADONNA', detail: '48.8598° N, 2.3362° E', src: 'Pictures/CDG/IMG_1605.jpeg' },
        { title: 'MADONNA & CHILD PANEL', detail: '48.8599° N, 2.3363° E', src: 'Pictures/CDG/IMG_1606.jpeg' },
        { title: 'CRUCIFIXION PANEL PAINTING', detail: '48.8598° N, 2.3360° E', src: 'Pictures/CDG/IMG_1607.jpeg' },
        { title: 'MONA LISA IN GALLERY', detail: '48.8602° N, 2.3353° E', src: 'Pictures/CDG/IMG_1615.jpeg' },
        { title: 'PAINTED DOME CROSSING', detail: '48.8601° N, 2.3353° E', src: 'Pictures/CDG/IMG_1621.jpeg' },
        { title: 'OVAL CLASSICAL CEILING', detail: '48.8604° N, 2.3342° E', src: 'Pictures/CDG/IMG_1638.jpeg' },
        { title: 'STUCCO & FRESCO CEILING', detail: '48.8599° N, 2.3372° E', src: 'Pictures/CDG/IMG_1645.jpeg' },
        { title: 'APOTHEOSIS OF HOMER', detail: '48.8598° N, 2.3376° E', src: 'Pictures/CDG/IMG_1649.jpeg' },
        { title: 'TAPESTRY SALON HALL', detail: '48.8610° N, 2.3379° E', src: 'Pictures/CDG/IMG_1654.jpeg' },
        { title: 'VENUS DE MILO', detail: '48.8599° N, 2.3373° E', src: 'Pictures/CDG/IMG_1671.jpeg' },
        { title: 'GREAT SPHINX OF TANIS', detail: '48.8609° N, 2.3369° E', src: 'Pictures/CDG/IMG_1678.jpeg' },
        { title: 'PALAIS GARNIER TORCHERE', detail: '48.8718° N, 2.3323° E', src: 'Pictures/CDG/IMG_1686.jpeg' },
        { title: 'OPERA HOUSE GRAND STAIRCASE', detail: '48.8717° N, 2.3319° E', src: 'Pictures/CDG/IMG_1688.jpeg' },
        { title: 'GILDED OPERA FOYER CEILING', detail: '48.8717° N, 2.3325° E', src: 'Pictures/CDG/IMG_1697.jpeg' },
        { title: 'PALAIS GARNIER AUDITORIUM', detail: '48.8719° N, 2.3317° E', src: 'Pictures/CDG/IMG_1706.jpeg' }
      ]
    },
    'lhr': {
      code: 'LHR',
      title: 'LONDON',
      countLabel: '5 FRAMES',
      extendedLocation: 'London & Cornwall / UK (2025)',
      photos: [
        { title: 'SUNSET ABOVE THE CLOUDS', detail: '52.7087° N, 1.3130° W', src: 'Pictures/LHR/IMG_1720.jpeg' },
        { title: 'CORNWALL SEA CLIFFS', detail: '50.3154° N, 5.2335° W', src: 'Pictures/LHR/IMG_1747.jpeg' },
        { title: 'STONE RAILWAY VIADUCT', detail: '50.3424° N, 4.7973° W', src: 'Pictures/LHR/IMG_1752.jpeg' },
        { title: 'ROCKY COASTAL COVE', detail: '50.3282° N, 4.6448° W', src: 'Pictures/LHR/IMG_1756.jpeg' },
        { title: 'LONDON EYE AT NIGHT', detail: '51.5044° N, 0.1165° W', src: 'Pictures/LHR/IMG_1769.jpeg' }
      ]
    },
    'fco': {
      code: 'FCO',
      title: 'ROME',
      countLabel: '36 FRAMES',
      extendedLocation: 'Rome & Vatican / Italy (2025)',
      photos: [
        { title: 'VATICAN COURTYARD FACADE', detail: '41.9059° N, 12.4545° E', src: 'Pictures/FCO/IMG_1260.jpeg' },
        { title: 'DARK MARBLE BUST', detail: '41.9064° N, 12.4548° E', src: 'Pictures/FCO/IMG_1264.jpeg' },
        { title: 'VENUS & CUPID STATUE', detail: '41.9064° N, 12.4547° E', src: 'Pictures/FCO/IMG_1289.jpeg' },
        { title: 'CLASSICAL MARBLE STATUE', detail: '41.9065° N, 12.4548° E', src: 'Pictures/FCO/IMG_1292.jpeg' },
        { title: 'DRAPED GODDESS STATUE', detail: '41.9066° N, 12.4543° E', src: 'Pictures/FCO/IMG_1320.jpeg' },
        { title: 'COFFERED BARREL VAULT', detail: '41.9066° N, 12.4543° E', src: 'Pictures/FCO/IMG_1327.jpeg' },
        { title: 'RED & GOLD COFFERED CEILING', detail: '41.9058° N, 12.4545° E', src: 'Pictures/FCO/IMG_1333.jpeg' },
        { title: 'SKY FRESCO CEILING PANEL', detail: '41.9059° N, 12.4541° E', src: 'Pictures/FCO/IMG_1339.jpeg' },
        { title: 'HEXAGONAL FRESCO PANEL', detail: '41.9057° N, 12.4541° E', src: 'Pictures/FCO/IMG_1340.jpeg' },
        { title: 'GILDED HEXAGON FRESCO', detail: '41.9057° N, 12.4541° E', src: 'Pictures/FCO/IMG_1342.jpeg' },
        { title: 'ORNATE GALLERY CEILING I', detail: '41.9049° N, 12.4542° E', src: 'Pictures/FCO/IMG_1355.jpeg' },
        { title: 'ORNATE GALLERY CEILING II', detail: '41.9046° N, 12.4542° E', src: 'Pictures/FCO/IMG_1356.jpeg' },
        { title: 'ORNATE GALLERY CEILING III', detail: '41.9045° N, 12.4542° E', src: 'Pictures/FCO/IMG_1357.jpeg' },
        { title: 'ORNATE GALLERY CEILING IV', detail: '41.9042° N, 12.4542° E', src: 'Pictures/FCO/IMG_1358.jpeg' },
        { title: 'MAP GALLERY VAULT', detail: '41.9043° N, 12.4542° E', src: 'Pictures/FCO/IMG_1361.jpeg' },
        { title: 'GALLERY OF MAPS', detail: '41.9043° N, 12.4542° E', src: 'Pictures/FCO/IMG_1362.jpeg' },
        { title: 'PASTORAL CEILING FRESCO', detail: '41.9041° N, 12.4542° E', src: 'Pictures/FCO/IMG_1363.jpeg' },
        { title: 'CITYSCAPE CEILING FRESCO', detail: '41.9039° N, 12.4544° E', src: 'Pictures/FCO/IMG_1364.jpeg' },
        { title: 'GOLD-FRAMED FRESCO PANEL', detail: '41.9035° N, 12.4542° E', src: 'Pictures/FCO/IMG_1366.jpeg' },
        { title: 'PERSPECTIVE VAULT FRESCO', detail: '41.8987° N, 12.4613° E', src: 'Pictures/FCO/IMG_1382.jpeg' },
        { title: 'BLUE DOME FRESCO', detail: '41.9033° N, 12.4552° E', src: 'Pictures/FCO/IMG_1385.jpeg' },
        { title: 'FOUR MEDALLIONS VAULT', detail: '41.9032° N, 12.4553° E', src: 'Pictures/FCO/IMG_1390.jpeg' },
        { title: 'CROSS-VAULTED FRESCO', detail: '41.9032° N, 12.4546° E', src: 'Pictures/FCO/IMG_1393.jpeg' },
        { title: 'DARK COFFERED ARCH', detail: '41.9038° N, 12.4548° E', src: 'Pictures/FCO/IMG_1406.jpeg' },
        { title: 'BLACK & GOLD COFFERS', detail: '41.9038° N, 12.4548° E', src: 'Pictures/FCO/IMG_1409.jpeg' },
        { title: 'CIRCULAR PROPHET FRESCO', detail: '41.9026° N, 12.4550° E', src: 'Pictures/FCO/IMG_1415.jpeg' },
        { title: 'RAPHAEL ROOMS FRESCO', detail: '41.9037° N, 12.4550° E', src: 'Pictures/FCO/IMG_1417.jpeg' },
        { title: 'ANGELS & POPE FRESCO', detail: '41.9039° N, 12.4556° E', src: 'Pictures/FCO/IMG_1418.jpeg' },
        { title: 'PAPAL CREST VAULT', detail: '41.9034° N, 12.4557° E', src: 'Pictures/FCO/IMG_1421.jpeg' },
        { title: 'HERALDIC CEILING MEDALLION', detail: '41.9042° N, 12.4546° E', src: 'Pictures/FCO/IMG_1422.jpeg' },
        { title: 'BLUE CREST VAULT', detail: '41.9053° N, 12.4539° E', src: 'Pictures/FCO/IMG_1426.jpeg' },
        { title: 'ST. PETER\'S BASILICA', detail: '41.9021° N, 12.4576° E', src: 'Pictures/FCO/IMG_1437.jpeg' },
        { title: 'SANT\'AGNESE IN AGONE', detail: '41.8998° N, 12.4731° E', src: 'Pictures/FCO/IMG_1450.jpeg' },
        { title: 'FOUNTAIN OF THE FOUR RIVERS', detail: '41.8990° N, 12.4732° E', src: 'Pictures/FCO/IMG_1452.jpeg' },
        { title: 'PANTHEON IN THE RAIN', detail: '41.8993° N, 12.4771° E', src: 'Pictures/FCO/IMG_1456.jpeg' },
        { title: 'TREVI FOUNTAIN OCEANUS', detail: '41.9008° N, 12.4833° E', src: 'Pictures/FCO/IMG_1478.jpeg' }
      ]
    },
    'flr': {
      code: 'FLR',
      title: 'FLORENCE',
      countLabel: '2 FRAMES',
      extendedLocation: 'Florence / Italy (2025)',
      photos: [
        { title: 'FLORENCE DUOMO SKYLINE', detail: '43.7632° N, 11.2650° E', src: 'Pictures/FLR/IMG_1242.jpeg' },
        { title: 'BRONZE DAVID STATUE', detail: '43.7629° N, 11.2651° E', src: 'Pictures/FLR/IMG_1248.jpeg', pos: '50% 15%' }
      ]
    },
    'psa': {
      code: 'PSA',
      title: 'PISA',
      countLabel: '4 FRAMES',
      extendedLocation: 'Pisa / Italy (2025)',
      photos: [
        { title: 'PISA BAPTISTERY', detail: '43.7228° N, 10.3958° E', src: 'Pictures/PSA/IMG_1225.jpeg' },
        { title: 'LEANING TOWER OF PISA', detail: '43.7225° N, 10.3956° E', src: 'Pictures/PSA/IMG_1230.jpeg' },
        { title: 'FALLEN ANGEL SCULPTURE', detail: '43.7232° N, 10.3966° E', src: 'Pictures/PSA/IMG_1232.jpeg' },
        { title: 'OLD STONE CITY GATE', detail: '43.7230° N, 10.3982° E', src: 'Pictures/PSA/IMG_1233.jpeg' }
      ]
    },
    'cok': {
      code: 'COK',
      title: 'KOCHI',
      countLabel: '5 FRAMES',
      extendedLocation: 'Kochi / India (2026)',
      photos: [
        { title: 'OVERLOOKING KOCHI GREENERY', detail: '9.5774° N, 76.5567° E', src: 'Pictures/COK/IMG_2676.jpeg' },
        { title: 'TOWERING APARTMENT FACADE', detail: '9.5775° N, 76.5565° E', src: 'Pictures/COK/IMG_2684.jpeg' },
        { title: 'WEDDING HALL STAGE', detail: '10.0091° N, 76.3179° E', src: 'Pictures/COK/IMG_2697.jpeg' },
        { title: 'CHINESE FISHING NET AT DUSK', detail: '9.9680° N, 76.2415° E', src: 'Pictures/COK/IMG_2710.jpeg' },
        { title: 'LIT STREET & MINIBUS', detail: '9.9819° N, 76.2748° E', src: 'Pictures/COK/IMG_2713.jpeg' }
      ]
    },
    'bkk': {
      code: 'BKK',
      title: 'BANGKOK',
      countLabel: '21 FRAMES',
      extendedLocation: 'Krabi & Bangkok / Thailand (2026)',
      photos: [
        { title: 'LITTLE HOME AO NANG ALLEY', detail: '8.0400° N, 98.8194° E', src: 'Pictures/BKK/IMG_2736.jpeg' },
        { title: 'CAFE WINDOW & GREENERY', detail: '8.0399° N, 98.8194° E', src: 'Pictures/BKK/IMG_2740.jpeg' },
        { title: 'LONGTAIL BOAT IN LAGOON', detail: '7.6829° N, 98.7674° E', src: 'Pictures/BKK/IMG_2765.jpeg' },
        { title: 'BEACH FIRE SHOW AT NIGHT', detail: '8.0320° N, 98.8211° E', src: 'Pictures/BKK/IMG_2789.jpeg' },
        { title: 'LIMESTONE CLIFFS FROM BOAT', detail: '8.0181° N, 98.8312° E', src: 'Pictures/BKK/IMG_2805.jpeg' },
        { title: 'RAILAY SEA CLIFF', detail: '8.0119° N, 98.8378° E', src: 'Pictures/BKK/IMG_2808.jpeg' },
        { title: 'LONGTAIL BOAT BY CLIFFS', detail: '8.0114° N, 98.8379° E', src: 'Pictures/BKK/IMG_2818.jpeg' },
        { title: 'LIT LIMESTONE CAVE STAIRWAY', detail: 'GPS UNAVAILABLE', src: 'Pictures/BKK/IMG_2839.jpeg' },
        { title: 'AO NANG STREET & CLIFF', detail: '8.0114° N, 98.8404° E', src: 'Pictures/BKK/IMG_2869.jpeg' },
        { title: 'RED LANTERN FOOTBRIDGE', detail: '8.0383° N, 98.8168° E', src: 'Pictures/BKK/IMG_2884.jpeg' },
        { title: 'RAINY BANGKOK SIDE STREET', detail: '13.7405° N, 100.5601° E', src: 'Pictures/BKK/IMG_2890.jpeg' },
        { title: 'MULTILEVEL MALL ATRIUM', detail: '13.7387° N, 100.5607° E', src: 'Pictures/BKK/IMG_2891.jpeg' },
        { title: 'INDOOR FLOATING MARKET', detail: '13.7267° N, 100.5098° E', src: 'Pictures/BKK/IMG_2898.jpeg' },
        { title: 'GIANT DACHSHUND SCULPTURE', detail: '13.7265° N, 100.5113° E', src: 'Pictures/BKK/IMG_2916.jpeg' },
        { title: 'CHAO PHRAYA SKYLINE AT NIGHT', detail: '13.7262° N, 100.5108° E', src: 'Pictures/BKK/IMG_2931.jpeg' },
        { title: 'GRAND PALACE PAVILION', detail: '13.7518° N, 100.4930° E', src: 'Pictures/BKK/IMG_2957.jpeg' },
        { title: 'GOLDEN GARUDA STATUES', detail: '13.7511° N, 100.4926° E', src: 'Pictures/BKK/IMG_2995.jpeg' },
        { title: 'GRAND PALACE SPIRES & GARDENS', detail: '13.7505° N, 100.4916° E', src: 'Pictures/BKK/IMG_3022.jpeg' },
        { title: 'RECLINING BUDDHA', detail: '13.7467° N, 100.4919° E', src: 'Pictures/BKK/IMG_3033.jpeg' },
        { title: 'YAOWARAT CHINATOWN SIGNS', detail: '13.7414° N, 100.5082° E', src: 'Pictures/BKK/IMG_3084.jpeg' },
        { title: 'FLORAL CHARACTER DISPLAY', detail: '13.7373° N, 100.5602° E', src: 'Pictures/BKK/IMG_3096.jpeg' }
      ]
    },
    'sin': {
      code: 'SIN',
      title: 'SINGAPORE',
      countLabel: '11 FRAMES',
      extendedLocation: 'Singapore (2026)',
      photos: [
        { title: 'BUDDHA TOOTH RELIC TEMPLE', detail: '1.2812° N, 103.8448° E', src: 'Pictures/SIN/IMG_2431.jpeg' },
        { title: 'GILDED TEMPLE STATUES', detail: '1.2813° N, 103.8444° E', src: 'Pictures/SIN/IMG_2441.jpeg' },
        { title: 'CHINATOWN MARKET STREET', detail: '1.2827° N, 103.8439° E', src: 'Pictures/SIN/IMG_2451.jpeg' },
        { title: 'SRI MARIAMMAN TEMPLE', detail: '1.2826° N, 103.8455° E', src: 'Pictures/SIN/IMG_2457.jpeg' },
        { title: 'SOTA ENTRANCE STEPS', detail: '1.2995° N, 103.8486° E', src: 'Pictures/SIN/IMG_2461.jpeg' },
        { title: 'CLOUD FOREST WATERFALL', detail: '1.2841° N, 103.8659° E', src: 'Pictures/SIN/IMG_2487.jpeg' },
        { title: 'JEEP IN THE FOLIAGE', detail: '1.2840° N, 103.8658° E', src: 'Pictures/SIN/IMG_2517.jpeg' },
        { title: 'MARINA BAY SANDS', detail: '1.2836° N, 103.8646° E', src: 'Pictures/SIN/IMG_2594.jpeg' },
        { title: 'SUPERTREE GROVE AT NIGHT', detail: '1.2818° N, 103.8642° E', src: 'Pictures/SIN/IMG_2607.jpeg' },
        { title: 'MERLION STATUE', detail: '1.2866° N, 103.8545° E', src: 'Pictures/SIN/IMG_2639.jpeg' },
        { title: 'JEWEL RAIN VORTEX', detail: '1.3602° N, 103.9895° E', src: 'Pictures/SIN/IMG_2643.jpeg' }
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
    const frameContent = `<span class="airport-code-display">${item.code}</span>`;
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
      const posStyle = photo.pos ? ` style="object-position: ${photo.pos};"` : '';
      const frameContent = photo.src
        ? `<img src="${photo.src}" alt="${photo.title}" loading="lazy"${posStyle}>`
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