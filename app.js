(function () {
  const translations = {
    te: {
      pageTitle: 'లీల సౌమ్య ♥ లోహిత్ · శుభ వివాహ ఆహ్వానము',
      skipLink: 'ప్రధాన విషయానికి వెళ్ళండి',
      thalapatraChant: 'శ్రీ రామా',
      thalapatraKicker: 'తాళపత్ర శుభలేఖ',
      thalapatraTitle: 'మా ఇంటి పెళ్లి పిలుపు',
      brideShort: 'లీల సౌమ్య',
      groomShort: 'లోహిత్',
      thalapatraDate: '12 డిసెంబర్ 2026 · శుభ వివాహం',
      openBtn: 'ఆహ్వానాన్ని చూడండి',
      themeBadge: 'తెలుగు ఇంటి అమ్మాయి',
      heroKicker: 'శుభమస్తు · అవిఘ్నమస్తు',
      heroHeading: 'మా వివాహ మహోత్సవానికి మీకు హృదయపూర్వక ఆహ్వానం',
      heroDateLine: '12 · 12 · 2026 | శుభముహూర్తం – రాత్రి 04:06',
      heroCaption: 'ఆనందంతో ఒక్కటవుతున్న రెండు హృదయాలు',
      blessingsKicker: 'దైవాశీస్సులు',
      blessingsTitle: 'శ్రీ గణేశాయ నమః',
      slokaText: 'వక్రతుండ మహాకాయ సూర్యకోటి సమప్రభ | నిర్విఘ్నం కురు మే దేవ సర్వకార్యేషు సర్వదా ||',
      blessingsBody: 'శ్రీ సీతారామచంద్ర స్వామి వారి దివ్య ఆశీస్సులతో మరియు మా పెద్దల దీవెనలతో, మా ఇంట జరుగనున్న శుభ వివాహ మహోత్సవానికి మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.',
      coupleKicker: 'శుభ పరిణయ బంధం',
      coupleTitle: 'వధూవరుల పరిచయం',
      brideLabel: 'వధువు',
      brideFullName: 'చి. లీల సౌమ్య',
      brideFamily: 'తెలుగు ఇంటి సంప్రదాయం మరియు ఆత్మీయతల మధ్య పెరిగిన మా గారాల పుత్రిక.',
      groomLabel: 'వరుడు',
      groomFullName: 'చి. లోహిత్ నాగ పట్టాభి',
      groomFamily: 'సంస్కారవంతమైన కుటుంబం నుండి వచ్చిన మా అల్లుడు.',
      muhurthamKicker: 'కళ్యాణ వేడుక',
      muhurthamTitle: 'శుభముహూర్తం',
      decMonth: 'డిసెంబర్ 2026',
      muhurthamTime: 'శనివారం రాత్రి గం. 04:06 ని.లకు (ఆదివారం తెల్లవారుజామున) · తులా లగ్నం',
      weddingVenueLabel: 'కళ్యాణ వేదిక',
      weddingVenueName: 'సూర్య కిరణ్ ఫంక్షన్ హాల్',
      weddingVenueAddr: 'బి.ఎస్.ఎన్.ఎల్. ఆఫీస్ దగ్గర, జంగారెడ్డిగూడెం, ఏలూరు జిల్లా, ఆంధ్రప్రదేశ్.',
      mapBtnWedding: 'కళ్యాణ వేదిక మ్యాప్ చూడండి',
      countdownLabel: 'శుభ ఘడియలకు ఇంకా...',
      cdDays: 'రోజులు',
      cdHours: 'గంటలు',
      cdMins: 'నిమిషాలు',
      cdSecs: 'సెకన్లు',
      countdownDone: 'శుభ వివాహ దినోత్సవ శుభాకాంక్షలు!',
      sapthapadiKicker: 'ఏడడుగుల ఏకత్వం',
      sapthapadiTitle: 'సప్తపది',
      sapthapadiIntro: 'అగ్నిసాక్షిగా వధూవరులు కలిసి నడిచే ఏడు పవిత్ర అడుగులు:',
      sap1Title: 'మొదటి అడుగు',
      sap1Desc: 'ఇంటిలో సమృద్ధి, పోషణ మరియు ఆనందం కలగాలని',
      sap2Title: 'రెండవ అడుగు',
      sap2Desc: 'శారీరక మరియు మానసిక బలం, ఆరోగ్యం కోసం',
      sap3Title: 'మూడవ అడుగు',
      sap3Desc: 'ధర్మబద్ధమైన సంపద మరియు ఐశ్వర్యం కోసం',
      sap4Title: 'నాల్గవ అడుగు',
      sap4Desc: 'కుటుంబంలో శాంతి, ప్రేమ మరియు అనుబంధం కోసం',
      sap5Title: 'ఐదవ అడుగు',
      sap5Desc: 'సత్సంతానం మరియు భావి తరాల శ్రేయస్సు కోసం',
      sap6Title: 'ఆరవ అడుగు',
      sap6Desc: 'జీవితమంతా సహనం, సమతుల్యతతో సాగాలని',
      sap7Title: 'ఏడవ అడుగు',
      sap7Desc: 'శాశ్వతమైన స్నేహం, నమ్మకం మరియు తోడు కోసం',
      receptionKicker: 'ఆత్మీయ విందు',
      receptionTitle: 'రిసెప్షన్ & విందు',
      receptionTime: 'మంగళవారం సాయంత్రం గం. 6:00 ని.ల నుండి',
      receptionVenueLabel: 'విందు వేదిక',
      receptionVenueName: 'శ్రీ వాసవి కన్యకా పరమేశ్వరి కళ్యాణ మండపం',
      receptionVenueAddr: 'సూర్యవీధి, ద్రాక్షారామం, ఆంధ్రప్రదేశ్.',
      mapBtnReception: 'రిసెప్షన్ వేదిక మ్యాప్ చూడండి',
      galleryKicker: 'మధుర స్మృతులు',
      closingTitle: 'మీ రాకే మా ఆనందం',
      closingBody: 'మీరు మీ కుటుంబ సమేతంగా విచ్చేసి, నూతన వధూవరులను ఆశీర్వదించి మా ఆనందాన్ని రెట్టింపు చేయాలని హృదయపూర్వకంగా కోరుకుంటున్నాము.',
      familySign: 'మీ ఆత్మీయ ఆహ్వానం — ఇరు కుటుంబాల వారు',
      rsvpTitle: 'మీ ఆగమన సందేశం & ఆశీస్సులు',
      rsvpNameLabel: 'మీ పేరు',
      rsvpNamePlaceholder: 'ఉదా: శ్రీనివాస్ రావు',
      rsvpEventLabel: 'హాజరయ్యే వేడుక',
      rsvpOptBoth: 'వివాహం & రిసెప్షన్ రెండింటికీ',
      rsvpOptWedding: 'వివాహం (12 డిసెంబర్ - జంగారెడ్డిగూడెం)',
      rsvpOptReception: 'రిసెప్షన్ (15 డిసెంబర్ - ద్రాక్షారామం)',
      rsvpSubmit: 'ఆశీస్సులు పంపండి',
      shareBtn: 'వాట్సాప్‌లో షేర్ చేయండి',
      footerNote: 'శుభ వివాహ ఆహ్వానం · 12.12.2026',
      rsvpThanks: 'ధన్యవాదాలు {name} గారు! మీ ఆశీస్సులు మాకు ఎంతో ఆనందాన్నిచ్చాయి.',
      shareText: 'చి. లీల సౌమ్య ♥ చి. లోహిత్ శుభ వివాహ ఆహ్వానం (12 డిసెంబర్ 2026). ఆహ్వానాన్ని చూడండి: ',
      musicPauseLabel: 'సంగీతాన్ని ఆపండి',
      musicPlayLabel: 'సంగీతాన్ని ప్లే చేయండి',
      petalsPauseLabel: 'పూల వర్షాన్ని ఆపండి',
      petalsPlayLabel: 'పూల వర్షాన్ని ప్రారంభించండి'
    },
    en: {
      pageTitle: 'Leela Sowmya ♥ Lohith · Wedding Invitation',
      skipLink: 'Skip to main content',
      thalapatraChant: 'Sri Rama',
      thalapatraKicker: 'Sacred Palm-Leaf Scroll',
      thalapatraTitle: 'Our Home Wedding Invitation',
      brideShort: 'Leela Sowmya',
      groomShort: 'Lohith',
      thalapatraDate: '12 December 2026 · Auspicious Wedding',
      openBtn: 'Open Invitation',
      themeBadge: 'Telugu Inti Ammayi',
      heroKicker: 'Shubhamastu · Avighnamastu',
      heroHeading: 'We warmly invite you to celebrate our wedding ceremony',
      heroDateLine: '12 · 12 · 2026 | Muhurtham – 04:06 AM (Night)',
      heroCaption: 'Two hearts uniting in grace and tradition',
      blessingsKicker: 'Divine Blessings',
      blessingsTitle: 'Sri Ganeshaya Namah',
      slokaText: 'Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarva Karyeshu Sarvada ||',
      blessingsBody: 'With the divine blessings of Lord Sri Sita Ramachandra Swamy and our beloved elders, we joyfully invite you and your family to grace our wedding celebrations.',
      coupleKicker: 'Sacred Union',
      coupleTitle: 'Bride & Groom',
      brideLabel: 'Bride',
      brideFullName: 'Chi. Leela Sowmya',
      brideFamily: 'Brought up with grace, warmth, and timeless Telugu household values.',
      groomLabel: 'Groom',
      groomFullName: 'Chi. Lohith Naga Pattabhi',
      groomFamily: 'Guided by tradition, kindness, and family values.',
      muhurthamKicker: 'Wedding Ceremony',
      muhurthamTitle: 'Subha Muhurtham',
      decMonth: 'December 2026',
      muhurthamTime: 'Saturday Night, 04:06 AM (Early Sunday Morning) · Tula Lagnam',
      weddingVenueLabel: 'Wedding Venue',
      weddingVenueName: 'Surya Kiran Function Hall',
      weddingVenueAddr: 'Near BSNL Office, Jangareddigudem, Eluru District, Andhra Pradesh.',
      mapBtnWedding: 'Open Wedding Venue in Maps',
      countdownLabel: 'Counting down to the auspicious moment...',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMins: 'Minutes',
      cdSecs: 'Seconds',
      countdownDone: 'Wishing the couple a blessed married life!',
      sapthapadiKicker: 'Seven Sacred Steps',
      sapthapadiTitle: 'Sapthapadi',
      sapthapadiIntro: 'The seven sacred vows taken together around the holy fire:',
      sap1Title: 'First Step',
      sap1Desc: 'For nourishment, abundance, and joy in our home',
      sap2Title: 'Second Step',
      sap2Desc: 'For physical and mental strength and good health',
      sap3Title: 'Third Step',
      sap3Desc: 'For righteous prosperity and shared wisdom',
      sap4Title: 'Fourth Step',
      sap4Desc: 'For peace, love, and harmony within the family',
      sap5Title: 'Fifth Step',
      sap5Desc: 'For blessed progeny and a bright future',
      sap6Title: 'Sixth Step',
      sap6Desc: 'For patience, balance, and lifelong companionship',
      sap7Title: 'Seventh Step',
      sap7Desc: 'For eternal friendship, trust, and devotion',
      receptionKicker: 'Celebration & Feast',
      receptionTitle: 'Reception & Dinner',
      receptionTime: 'Tuesday, 6:00 PM onwards',
      receptionVenueLabel: 'Reception Venue',
      receptionVenueName: 'Sri Vasavi Kanyaka Parameswari Kalyana Mandapam',
      receptionVenueAddr: 'Suryaveedhi, Draksharamam, Andhra Pradesh.',
      mapBtnReception: 'Open Reception Venue in Maps',
      galleryKicker: 'Cherished Moments',
      closingTitle: 'Your Presence Is Our Joy',
      closingBody: 'Please join us with your family to bless the newlyweds and make this auspicious celebration truly memorable.',
      familySign: 'Warmly invited by Both Families',
      rsvpTitle: 'Send Your Blessings & RSVP',
      rsvpNameLabel: 'Your Name',
      rsvpNamePlaceholder: 'e.g. Srinivas Rao',
      rsvpEventLabel: 'Attending',
      rsvpOptBoth: 'Both Wedding & Reception',
      rsvpOptWedding: 'Wedding (12 Dec - Jangareddigudem)',
      rsvpOptReception: 'Reception (15 Dec - Draksharamam)',
      rsvpSubmit: 'Send Blessings',
      shareBtn: 'Share on WhatsApp',
      footerNote: 'Wedding Invitation · 12.12.2026',
      rsvpThanks: 'Thank you, {name}! Your warm wishes mean the world to both families.',
      shareText: 'You are cordially invited to the wedding of Leela Sowmya ♥ Lohith (12 Dec 2026). View invitation: ',
      musicPauseLabel: 'Pause wedding music',
      musicPlayLabel: 'Play wedding music',
      petalsPauseLabel: 'Pause falling petals',
      petalsPlayLabel: 'Resume falling petals'
    }
  };

  let currentLang = 'te';
  try {
    const saved = localStorage.getItem('sowmya_lohith_lang');
    if (saved === 'en' || saved === 'te') currentLang = saved;
  } catch (e) {}

  const overlay = document.getElementById('thalapatra-overlay');
  const pageShell = document.getElementById('page-shell');
  const openBtn = document.getElementById('open-invite-btn');
  const mainContent = document.getElementById('main-content');
  const audio = document.getElementById('wedding-audio');
  const musicBtn = document.getElementById('music-btn');
  const petalsBtn = document.getElementById('petals-btn');
  const petalsLayer = document.getElementById('petals-layer');
  const langButtons = document.querySelectorAll('.lang-btn');
  const shareBtn = document.getElementById('whatsapp-share-btn');
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpStatus = document.getElementById('rsvp-status');

  let isPlaying = false;
  let petalsPaused = false;

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (el.tagName === 'A' && el.querySelector('span')) {
          el.querySelector('span').textContent = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    musicBtn.setAttribute('aria-label', isPlaying ? dict.musicPauseLabel : dict.musicPlayLabel);
    petalsBtn.setAttribute('aria-label', petalsPaused ? dict.petalsPlayLabel : dict.petalsPauseLabel);

    const shareUrl = encodeURIComponent(dict.shareText + window.location.href);
    shareBtn.href = `https://wa.me/?text=${shareUrl}`;

    try {
      localStorage.setItem('sowmya_lohith_lang', lang);
    } catch (e) {}
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Audio controls
  function startMusic() {
    if (!audio) return;
    audio.volume = 0.55;
    audio.play().then(() => {
      isPlaying = true;
      musicBtn.classList.remove('is-muted');
      musicBtn.setAttribute('aria-label', translations[currentLang].musicPauseLabel);
    }).catch(() => {
      isPlaying = false;
      musicBtn.classList.add('is-muted');
    });
  }

  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      musicBtn.classList.add('is-muted');
      musicBtn.setAttribute('aria-label', translations[currentLang].musicPlayLabel);
    } else {
      startMusic();
    }
  });

  // Petals animation (respecting prefers-reduced-motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && petalsLayer) {
    for (let i = 0; i < 14; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${11 + Math.random() * 9}s`;
      petal.style.animationDelay = `${-Math.random() * 14}s`;
      petal.style.setProperty('--drift', `${(Math.random() * 110 - 55).toFixed(0)}px`);
      petalsLayer.appendChild(petal);
    }
  }

  petalsBtn.addEventListener('click', () => {
    petalsPaused = !petalsPaused;
    petalsLayer.classList.toggle('paused', petalsPaused);
    petalsBtn.setAttribute(
      'aria-label',
      petalsPaused ? translations[currentLang].petalsPlayLabel : translations[currentLang].petalsPauseLabel
    );
  });

  // Open Thalapatra Invitation
  openBtn.addEventListener('click', () => {
    overlay.classList.add('is-closing');
    pageShell.removeAttribute('inert');
    startMusic();

    const finishOpen = () => {
      overlay.style.display = 'none';
      mainContent.focus();
    };

    if (reduceMotion || overlay.getAnimations().length === 0) {
      finishOpen();
    } else {
      setTimeout(finishOpen, 650);
    }
  });

  // Scroll Progress
  const progressBar = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Scroll Reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Countdown to 12 Dec 2026 Saturday Night 04:06 AM (13 Dec 2026 04:06 AM IST)
  const targetTime = new Date('2026-12-13T04:06:00+05:30').getTime();
  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');
  const cdGrid = document.getElementById('countdown-grid');
  const cdDone = document.getElementById('countdown-done');

  function pad(n) {
    return n < 10 ? `0${n}` : String(n);
  }

  function tickCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      cdGrid.hidden = true;
      cdDone.hidden = false;
      return;
    }
    dEl.textContent = String(Math.floor(diff / 86400000));
    hEl.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
    sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // RSVP Form
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const guestName = document.getElementById('guest-name').value.trim();
    if (!guestName) return;
    rsvpStatus.textContent = translations[currentLang].rsvpThanks.replace('{name}', guestName);
    rsvpForm.reset();
  });

  // Initialize language
  applyLanguage(currentLang);
})();
