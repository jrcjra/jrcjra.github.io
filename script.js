/* ==========================================================================
   Portafolio Ejecutivo — Jesús Ricardo Rodríguez Rivera
   Vanilla JS: i18n (ES/EN), responsive popover navbar, scrollspy,
   experience filters, accessible accordions, scroll reveals, print CV.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Bilingual Content Dictionary (ES / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      __title: 'Jesús Ricardo Rodríguez Rivera | Docente, Investigador & Estratega Senior',
      __description:
        'Portafolio ejecutivo y CV de Jesús Ricardo Rodríguez Rivera. Docente e Investigador de la Facultad de Postgrado - UNITEC. Minería de Datos, Data Science & GIS. Más de 30 años de liderazgo estratégico en Tegucigalpa, Honduras.',
      skipLink: 'Saltar al contenido principal',
      brandAria: 'Jesús Ricardo Rodríguez Rivera — Inicio',
      brandRole: 'UNITEC · Data Science · GIS',
      navAria: 'Navegación principal',
      menuAria: 'Abrir menú',
      menuLabel: 'Menú',
      navImpact: 'Impacto',
      navExperience: 'Experiencia',
      navEducation: 'Educación',
      navPublications: 'Publicaciones',
      navCertifications: 'Certificaciones',
      navContact: 'Contacto',
      langGroupAria: 'Selector de idioma',

      heroKicker: 'Docente & Investigador · Facultad de Postgrado — UNITEC',
      heroSubtitle: 'Minería de Datos, Data Science & GIS · +30 años de Liderazgo Estratégico',
      heroLead:
        'Estratega Senior, docente de postgrado e investigador con más de tres décadas de trayectoria en dirección de sistemas de información, modelado cuantitativo y analítica aplicada. Especialista en transformar datos complejos en activos estratégicos de decisión y gobernanza: desde la concepción del Sistema Nacional de Información Ambiental (SINIA) hasta la modernización digital con un impacto superior al +45% en recaudación y eficiencia operativa.',
      ctaExperience: 'Ver Trayectoria',
      ctaContact: 'Contactar',
      ctaPrintCv: 'Descargar CV (PDF)',
      metaLocationLabel: 'Ubicación',
      metaLangLabel: 'Idiomas',
      metaLangValue: 'Español (Nativo) · Inglés (C1/C2)',
      metaEmailLabel: 'Correo',
      portraitAria: 'Ficha ejecutiva de Jesús Ricardo Rodríguez Rivera',
      portraitSubcaption: 'Facultad de Postgrado · UNITEC<br>Tegucigalpa, Honduras',

      kpiHeading: 'Indicadores clave de impacto',
      kpi1Label: 'Años de liderazgo estratégico',
      kpi1Detail: 'Dirección ejecutiva en tecnologías de información, GIS y analítica aplicada.',
      kpi2Label: 'Ingresos propios auditados',
      kpi2Detail: 'Sistema Nacional de Boletería Digital desarrollado e implementado en el IHAH.',
      kpi3Label: 'Downtime operativo · 45 municipios',
      kpi3Detail: 'Federación catastral y +40% de eficiencia binacional lograda en MUGOLFO.',
      kpi4Label: 'KPIs ambientales integrados',
      kpi4Detail: 'Conectados a redes globales mediante SINIA, GEOSS y SERVIR.',

      expEyebrow: 'Trayectoria Profesional',
      expTitle: 'Experiencia en Academia, Gobierno, TI y Cooperación Internacional',
      expIntro:
        'Filtre los cargos y consultorías clave por eje de especialización para explorar el alcance e impacto verificable de cada iniciativa.',
      filterAria: 'Filtrar experiencia profesional',
      filterAll: 'Todas',
      filterAcademia: 'Academia',
      filterGov: 'Dirección TI & Gobierno',
      filterGis: 'GIS & Cooperación',

      tagAcademia: 'Academia',
      tagGov: 'Dirección TI & Gobierno',
      tagGis: 'GIS & Cooperación',
      tagGovGis: 'Gobierno · GIS',

      exp1Period: '2024 – Actualidad',
      exp1Role: 'Docente de Postgrado e Investigador',
      exp1Desc:
        'Cátedras de maestría (Metodologías de Investigación Aplicada, Analítica y Gestión de Datos, Trabajo Final de Graduación, Técnicas de Recolección y Sistematización de Variables Socioeconómicas), tutoría de tesis y uso de IA aplicada al análisis cuantitativo.',
      exp1Sub:
        '<strong>Consultoría paralela:</strong> Consultor CCIC / INFOP y otras organizaciones (Jul 2019 – Actualidad).',

      exp2Role: 'Especialista en Ordenamiento Territorial I',
      exp2Desc:
        'Modelado de variables socioeconómicas y espaciales para políticas públicas y estandarización cuantitativa de bases de datos territoriales.',

      exp3Role: 'Consultor Senior en Gestión de TI & SIG',
      exp3Desc:
        'Reducción del 30% en downtime operativo, federación de catastros y datos espaciales de 45 municipalidades (+40% eficiencia binacional) y rol como Punto Focal del International Charter para emergencias satelitales.',
      exp3H1: '-30% downtime operativo',
      exp3H2: '45 municipalidades unificadas',
      exp3H3: '+40% eficiencia binacional',
      exp3H4: 'International Charter',

      exp4Role: 'Especialista en Asistencia para el Desarrollo & GIS',
      exp4Desc:
        'Análisis geoestadístico en programas DO1 y DO2, 100% cumplimiento de metadatos internacionales y establecimiento del benchmark para el premio GIS Post Award.',
      exp4H1: 'Programas DO1 y DO2',
      exp4H2: '100% metadatos internacionales',

      exp5Role: 'Jefe de la Unidad de Informática',
      exp5Desc:
        'Concepción e implementación del Sistema Nacional de Boletería Digital (+45% ingresos auditados) y despliegue de la primera VPN nacional conectando sede central con Parques Arqueológicos en tiempo real.',
      exp5H1: '+45% ingresos auditados',
      exp5H2: 'Primera VPN nacional en tiempo real',

      exp6Period: 'Abr 2013 – Oct 2013',
      exp6Role: 'Coordinador del Observatorio Ambiental Regional (OAR)',
      exp6Desc:
        'Estandarización de Indicadores Regionales de Pérdidas y Daños para los 8 gobiernos del bloque SICA y diseño del Blueprint lógico regional.',
      exp6H1: '8 gobiernos del bloque SICA',
      exp6H2: 'Blueprint lógico regional',

      exp7Role: 'Director del SINIA (2004–06) y Coordinador del SIT (1997–04)',
      exp7Desc:
        'Concepción y dirección de plataforma con 60+ KPIs (base de GEO Honduras 2005), conexión internacional con GEOSS y SERVIR, y diseño original del Sistema de Información Territorial (SIT).',
      exp7H1: '60+ KPIs (GEO Honduras 2005)',
      exp7H3: 'Diseño original del SIT',

      eduEyebrow: 'Formación Académica',
      eduTitle: 'Excelencia de Posgrado en Economía, Datos y TI',
      edu1Year: '2025 – Presente',
      edu1Degree: 'PhD (c) en Economía y Negocios',
      edu1Status: 'Candidato doctoral · En curso',
      edu2Degree: 'Maestría en Analítica de Negocios',
      goldMedal: 'Medalla de Oro',
      edu3Degree: 'Maestría en Gestión de TI',
      edu4Degree: 'Maestría en Metodologías de Investigación Económica y Social',
      silverMedal: 'Medalla de Plata',
      edu5Degree: 'Lic. Informática Administrativa',

      pubEyebrow: 'Producción Científica',
      pubTitle: 'Publicaciones Destacadas e Informes Nacionales',
      pub1Status: '6th LACCEI LEIRD 2026 · En revisión',
      pub4Venue: 'Revista Yaxkin & Informes Nacionales',
      pub4Title: 'Publicaciones arbitradas y coautoría en informes nacionales estratégicos',
      pub4Desc:
        'Artículos en <strong>Revista Yaxkin</strong> (2007, 2009, 2010) y coautoría en informes nacionales: <strong>GEO Honduras 2005</strong>, <strong>Sitio Ramsar 1000 Golfo de Fonseca</strong>, <strong>Estrategia Nacional de Biodiversidad</strong>, entre otros.',

      certEyebrow: 'Actualización Continua',
      certTitle: 'Certificaciones Recientes y Destacadas',
      cert1Title: 'Data Science, IA & Business Intelligence',
      cert1Count: '9 certificaciones',
      certCensus: 'Estadística y Muestreo',
      cert2Title: 'GIS & Sensores Remotos',
      cert2Count: '4 especializaciones internacionales',
      certItc: 'ITC Holanda',
      cert3Title: 'Docencia Superior & Pedagogía',
      cert3Count: 'UNITEC · 2024–2025',
      certTeach1: 'IA como asistente docente',
      certTeach2: 'IA en procesamiento de datos',
      certTeach3: 'APA 7.ª edición',
      certTeach4: 'Modelo Educativo Institucional',

      contactEyebrow: 'Contacto Directo',
      contactTitle: 'Disponible para dirección estratégica, consultoría analítica y colaboración académica',
      contactDesc:
        'Tegucigalpa, Honduras · Idiomas de trabajo: Español (Nativo) e Inglés (C1/C2 - Avanzado Profesional).',
      emailLabel: 'Correo electrónico',
      copyEmailAria: 'Copiar correo electrónico',
      copyBtn: 'Copiar',
      copiedBtn: 'Copiado',
      copiedMsg: 'Correo copiado al portapapeles: jrivera.hn@gmail.com',
      phoneLabel: 'Teléfono / WhatsApp',
      cvLabel: 'Currículum Vitae Ejecutivo',
      cvValue: 'Descargar CV en PDF (vista limpia de impresión)',
      backToTop: 'Volver arriba ↑'
    },

    en: {
      __title: 'Jesús Ricardo Rodríguez Rivera | Graduate Faculty, Researcher & Senior Strategist',
      __description:
        'Executive portfolio and CV of Jesús Ricardo Rodríguez Rivera. Graduate Professor & Researcher at UNITEC. Data Mining, Data Science & GIS. Over 30 years of strategic leadership in Tegucigalpa, Honduras.',
      skipLink: 'Skip to main content',
      brandAria: 'Jesús Ricardo Rodríguez Rivera — Home',
      brandRole: 'UNITEC · Data Science · GIS',
      navAria: 'Primary navigation',
      menuAria: 'Open menu',
      menuLabel: 'Menu',
      navImpact: 'Impact',
      navExperience: 'Experience',
      navEducation: 'Education',
      navPublications: 'Publications',
      navCertifications: 'Certifications',
      navContact: 'Contact',
      langGroupAria: 'Language selector',

      heroKicker: 'Faculty & Researcher · Graduate School — UNITEC',
      heroSubtitle: 'Data Mining, Data Science & GIS · +30 Years of Strategic Leadership',
      heroLead:
        'Senior Strategist, graduate professor, and researcher with over three decades leading information systems, quantitative modeling, and applied analytics. Specialist in turning complex data into strategic decision-making and governance assets: from conceiving the National Environmental Information System (SINIA) to digital modernization achieving over +45% growth in audited revenue and operational efficiency.',
      ctaExperience: 'View Experience',
      ctaContact: 'Contact',
      ctaPrintCv: 'Download CV (PDF)',
      metaLocationLabel: 'Location',
      metaLangLabel: 'Languages',
      metaLangValue: 'Spanish (Native) · English (C1/C2)',
      metaEmailLabel: 'Email',
      portraitAria: 'Executive profile card for Jesús Ricardo Rodríguez Rivera',
      portraitSubcaption: 'Graduate School · UNITEC<br>Tegucigalpa, Honduras',

      kpiHeading: 'Key impact indicators',
      kpi1Label: 'Years of strategic leadership',
      kpi1Detail: 'Executive direction across IT, GIS, and applied data analytics.',
      kpi2Label: 'Audited own-source revenue',
      kpi2Detail: 'National Digital Ticketing System engineered and deployed at IHAH.',
      kpi3Label: 'Operational downtime · 45 municipalities',
      kpi3Detail: 'Cadastral federation and +40% binational efficiency achieved at MUGOLFO.',
      kpi4Label: 'Environmental KPIs integrated',
      kpi4Detail: 'Connected to global networks through SINIA, GEOSS, and SERVIR.',

      expEyebrow: 'Professional Experience',
      expTitle: 'Leadership across Academia, Government, IT & International Cooperation',
      expIntro:
        'Filter key appointments and advisory roles by specialization to explore the verifiable scope and impact of each initiative.',
      filterAria: 'Filter professional experience',
      filterAll: 'All',
      filterAcademia: 'Academia',
      filterGov: 'IT Leadership & Gov',
      filterGis: 'GIS & Cooperation',

      tagAcademia: 'Academia',
      tagGov: 'IT Leadership & Gov',
      tagGis: 'GIS & Cooperation',
      tagGovGis: 'Government · GIS',

      exp1Period: '2024 – Present',
      exp1Role: 'Graduate Professor & Researcher',
      exp1Desc:
        'Master’s courses (Applied Research Methodologies, Data Analytics & Management, Capstone Thesis, Collection & Systematization of Socioeconomic Variables), thesis supervision, and AI applied to quantitative analysis.',
      exp1Sub:
        '<strong>Parallel advisory:</strong> Consultant for CCIC / INFOP and other organizations (Jul 2019 – Present).',

      exp2Role: 'Territorial Planning Specialist I',
      exp2Desc:
        'Modeling socioeconomic and spatial variables for public policy and quantitative standardization of territorial databases.',

      exp3Role: 'Senior IT Management & GIS Consultant',
      exp3Desc:
        'Achieved -30% operational downtime, federated cadastres and spatial data across 45 municipalities (+40% binational efficiency), and served as International Charter Focal Point for satellite emergency response.',
      exp3H1: '-30% operational downtime',
      exp3H2: '45 unified municipalities',
      exp3H3: '+40% binational efficiency',
      exp3H4: 'International Charter',

      exp4Role: 'Development Assistance & GIS Specialist',
      exp4Desc:
        'Geostatistical analysis across DO1 and DO2 programs, 100% international metadata compliance, and benchmark setting for the GIS Post Award.',
      exp4H1: 'DO1 & DO2 programs',
      exp4H2: '100% international metadata',

      exp5Role: 'Head of the IT Unit',
      exp5Desc:
        'Architected the National Digital Ticketing System (+45% audited revenue) and deployed the first national VPN connecting headquarters with Archaeological Parks in real time.',
      exp5H1: '+45% audited revenue',
      exp5H2: 'First real-time national VPN',

      exp6Period: 'Apr 2013 – Oct 2013',
      exp6Role: 'Coordinator, Regional Environmental Observatory (OAR)',
      exp6Desc:
        'Standardized Regional Loss and Damage Indicators for the 8 SICA member governments and designed the regional logical Blueprint.',
      exp6H1: '8 SICA member governments',
      exp6H2: 'Regional logical Blueprint',

      exp7Role: 'Director of SINIA (2004–06) & Coordinator of SIT (1997–04)',
      exp7Desc:
        'Conceived and led a platform integrating 60+ KPIs (basis for GEO Honduras 2005), connected internationally to GEOSS and SERVIR, and authored the original design of the Territorial Information System (SIT).',
      exp7H1: '60+ KPIs (GEO Honduras 2005)',
      exp7H3: 'Original SIT architecture',

      eduEyebrow: 'Academic Background',
      eduTitle: 'Graduate Distinction in Economics, Analytics & IT',
      edu1Year: '2025 – Present',
      edu1Degree: 'PhD (c) in Economics and Business',
      edu1Status: 'Doctoral candidate · In progress',
      edu2Degree: 'M.Sc. in Business Analytics',
      goldMedal: 'Gold Medal',
      edu3Degree: 'M.Sc. in IT Management',
      edu4Degree: 'M.Sc. in Economic and Social Research Methodologies',
      silverMedal: 'Silver Medal',
      edu5Degree: 'B.Sc. in Administrative Informatics',

      pubEyebrow: 'Scholarly Output',
      pubTitle: 'Selected Publications & National Reports',
      pub1Status: '6th LACCEI LEIRD 2026 · Under review',
      pub4Venue: 'Revista Yaxkin & National Reports',
      pub4Title: 'Peer-reviewed articles and co-authorship in national strategic reports',
      pub4Desc:
        'Articles in <strong>Revista Yaxkin</strong> (2007, 2009, 2010) and co-authorship in national reports: <strong>GEO Honduras 2005</strong>, <strong>Ramsar Site 1000 Gulf of Fonseca</strong>, <strong>National Biodiversity Strategy</strong>, among others.',

      certEyebrow: 'Continuing Education',
      certTitle: 'Recent & Notable Certifications',
      cert1Title: 'Data Science, AI & Business Intelligence',
      cert1Count: '9 certifications',
      certCensus: 'Statistics & Sampling',
      cert2Title: 'GIS & Remote Sensing',
      cert2Count: '4 international specializations',
      certItc: 'ITC Netherlands',
      cert3Title: 'Higher Education & Pedagogy',
      cert3Count: 'UNITEC · 2024–2025',
      certTeach1: 'AI as teaching assistant',
      certTeach2: 'AI in data processing',
      certTeach3: 'APA 7th edition',
      certTeach4: 'Institutional Educational Model',

      contactEyebrow: 'Direct Contact',
      contactTitle: 'Available for strategic leadership, analytics advisory, and academic collaboration',
      contactDesc:
        'Tegucigalpa, Honduras · Working languages: Spanish (Native) and English (C1/C2 - Advanced Professional).',
      emailLabel: 'Email address',
      copyEmailAria: 'Copy email address',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copiedMsg: 'Email copied to clipboard: jrivera.hn@gmail.com',
      phoneLabel: 'Phone / WhatsApp',
      cvLabel: 'Executive Curriculum Vitae',
      cvValue: 'Download CV as PDF (clean print view)',
      backToTop: 'Back to top ↑'
    }
  };

  let currentLang = 'es';

  function applyLanguage(lang) {
    const dict = I18N[lang];
    if (!dict) return;

    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.__title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.__description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.hasOwn(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (Object.hasOwn(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      /* Ignore storage restrictions */
    }

    // Re-check navbar width after translated labels change length
    measureHeaderLayout();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     2. Responsive Header (Popover when narrow, Inline when wide)
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const headerInner = header ? header.querySelector('.header-inner') : null;
  const siteMenu = document.getElementById('site-menu');
  let lastHeaderWidth = 0;

  function measureHeaderLayout() {
    if (!header || !headerInner || !siteMenu) return;

    const wasWide = header.classList.contains('is-wide');
    const wasOpen = !wasWide && siteMenu.matches?.(':popover-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

    if (fitsInline) {
      header.classList.add('is-wide');
      siteMenu.removeAttribute('popover');
    } else {
      header.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      if (wasOpen && typeof siteMenu.showPopover === 'function') {
        try {
          siteMenu.showPopover();
        } catch {
          /* Popover may already be open */
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  if (header && headerInner && siteMenu) {
    // Load popover polyfill only if missing in older browsers
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect?.width ?? 0;
        const isWide = header.classList.contains('is-wide');
        if (isWide || width > lastHeaderWidth) {
          measureHeaderLayout();
        }
        lastHeaderWidth = width;
      });
      ro.observe(header);
      ro.observe(siteMenu);
    }

    window.addEventListener('resize', measureHeaderLayout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureHeaderLayout);
    }

    // Sync aria-expanded on mobile popover toggle
    const menuButton = header.querySelector('.menu-button');
    if (menuButton) {
      siteMenu.addEventListener('toggle', (event) => {
        menuButton.setAttribute('aria-expanded', String(event.newState === 'open'));
      });
    }

    // Close mobile popover when clicking a section link
    siteMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        if (!header.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
          try {
            siteMenu.hidePopover();
          } catch {
            /* Ignore if closed */
          }
        }
      });
    });

    // Subtle elevation when scrolled
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    measureHeaderLayout();
  }

  /* ------------------------------------------------------------------------
     3. Single-Active Scrollspy Navigation
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.site-menu a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActiveNavLink(targetId) {
    navLinks.forEach((link) => {
      const isCurrent = Boolean(targetId) && link.getAttribute('href') === `#${targetId}`;
      link.classList.toggle('target-current', isCurrent);
      link.setAttribute('aria-current', isCurrent ? 'true' : 'false');
    });
  }

  if (observedSections.length) {
    let spyTicking = false;
    const updateActiveSection = () => {
      spyTicking = false;
      const offset = (header?.offsetHeight || 72) + 80;
      const scrollY = window.scrollY;
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveNavLink(observedSections[observedSections.length - 1].id);
        return;
      }

      let activeId = '';
      for (const sec of observedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= offset) {
          activeId = sec.id;
        }
      }
      setActiveNavLink(activeId);
    };

    const scheduleSpy = () => {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('resize', scheduleSpy);
    updateActiveSection();
  }

  /* ------------------------------------------------------------------------
     4. Experience Interactive Filters
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const expCards = Array.from(document.querySelectorAll('.exp-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('is-active', active);
      });

      expCards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(/\s+/);
        const match = filter === 'all' || categories.includes(filter);
        card.hidden = !match;
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Accessible Certification Accordions
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & KPI Counter Animation (prefers-reduced-motion safe)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // Subtle KPI count-up once visible
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.counterTarget);
          const prefix = el.dataset.counterPrefix || '';
          const suffix = el.dataset.counterSuffix || '';
          const duration = 900;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(eased * target);
            el.textContent = `${prefix}${value}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = `${prefix}${target}${suffix}`;
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('[data-counter-target]').forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Copy Email & Print Executive CV (PDF)
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.dataset.copyText || 'jrivera.hn@gmail.com';
      const dict = I18N[currentLang];
      const labelSpan = copyBtn.querySelector('span');

      try {
        await navigator.clipboard.writeText(text);
        copyStatus.textContent = dict.copiedMsg;
        if (labelSpan) labelSpan.textContent = dict.copiedBtn;
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = dict.copyBtn;
        }, 2200);
      } catch {
        // Fallback selection prompt if clipboard API blocked
        copyStatus.textContent = text;
      }
    });
  }

  document.querySelectorAll('[data-print-cv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });

  /* ------------------------------------------------------------------------
     8. Initialize saved language & year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let savedLang = 'es';
  try {
    const stored = localStorage.getItem('portfolio_lang');
    if (stored === 'en' || stored === 'es') savedLang = stored;
  } catch {
    /* Default ES */
  }
  applyLanguage(savedLang);
})();
