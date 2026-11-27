/* =========================================================
   Football Zone — script.js
   داده باشگاه‌ها + جست‌وجو + فیلتر + Modal + تم + منوی موبایل
   آمار افتخارات: تا پایان فصل ۲۰۲۴–۲۰۲۵
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  const toFa = v => String(v).replace(/[0-9]/g, d => FA_DIGITS[d]);

  const MW = 'https://mwallpaper.ir/wp-content/uploads/';
  const mw = p => MW + encodeURI(p);

  /* ---------------- داده باشگاه‌ها ---------------- */
  const CLUBS = [
    {
      id: 'barcelona', name: 'بارسلونا', nameEn: 'Barcelona', aliases: 'بارسا بارسا آبی اناری کاتالونیا',
      fullName: 'Futbol Club Barcelona — باشگاه فوتبال بارسلونا',
      country: 'اسپانیا', flag: '🇪🇸', founded: 1899,
      stadium: 'اسپاتیفای کمپ نو (بارسلون)', kit: 'اناری و آبی (بلوگرانا)',
      short: 'نماد کاتالونیا و خانه سبک تیکی‌تاکا؛ باشگاهی که «بیش از یک باشگاه» است.',
      long: 'بارسلونا در سال ۱۸۹۹ به ابتکار ژوان گامپر سوئیسی تأسیس شد و امروز نماد هویت و فرهنگ کاتالونیا به شمار می‌رود؛ شعار «بیش از یک باشگاه» ریشه در همین نقش اجتماعی دارد. آکادمی لاماسیا ستارگانی چون مسی، ژاوی و اینیستا را به فوتبال جهان معرفی کرد و سبک پاس‌کاری «تیکی‌تاکا» میراث ماندگار این باشگاه است.',
      note: '',
      honors: {
        ucl:    { count: 5, last: '۲۰۱۴–۱۵' },
        league: { count: 28, name: 'لالیگا', last: '۲۰۲۴–۲۵' },
        cup:    { count: 32, name: 'کوپا دل ری', last: '۲۰۲۴–۲۵' }
      },
      logo: { src: mw('2021/01/والپیپر-لوگوی-بارسلونا.jpg'), pos: '50% 52%' },
      banner: {
        thumb: mw('2022/06/والپیپر-ورزشگاه-نیوکمپ-1024x640.jpg'),
        full: mw('2022/06/والپیپر-ورزشگاه-نیوکمپ.jpg'),
        alt: 'ورزشگاه نیوکمپ، خانه بارسلونا'
      }
    },
    {
      id: 'real-madrid', name: 'رئال مادرید', nameEn: 'Real Madrid', aliases: 'رئال کهکشانی‌ها مادرید',
      fullName: 'Real Madrid Club de Fútbol — باشگاه فوتبال رئال مادرید',
      country: 'اسپانیا', flag: '🇪🇸', founded: 1902,
      stadium: 'سانتیاگو برنابئو (مادرید)', kit: 'سفید یک‌دست',
      short: 'پادشاه اروپا با ۱۵ قهرمانی لیگ قهرمانان و لقب بهترین باشگاه قرن بیستم.',
      long: 'رئال مادرید در سال ۱۹۰۲ تأسیس شد و فیفا آن را بهترین باشگاه قرن بیستم نامیده است. کهکشانی‌ها با ۱۵ قهرمانی، پرافتخارترین تیم تاریخ جام باشگاه‌های اروپا / لیگ قهرمانان هستند و ۵ قهرمانی پیاپی در نخستین دوره‌ها (۱۹۵۶ تا ۱۹۶۰) هنوز رکوردی دست‌نیافتنی است.',
      note: '',
      honors: {
        ucl:    { count: 15, last: '۲۰۲۳–۲۴' },
        league: { count: 36, name: 'لالیگا', last: '۲۰۲۳–۲۴' },
        cup:    { count: 20, name: 'کوپا دل ری', last: '۲۰۲۲–۲۳' }
      },
      logo: { src: mw('2021/01/لوگوی-رئال-مادرید.jpg'), pos: '50% 49%' },
      banner: {
        thumb: mw('2022/06/والپیپر-ورزشگاه-سانتیاگو-برنابئو-1024x768.jpg'),
        full: mw('2022/06/والپیپر-ورزشگاه-سانتیاگو-برنابئو.jpg'),
        alt: 'ورزشگاه سانتیاگو برنابئو، خانه رئال مادرید'
      }
    },
    {
      id: 'manchester-united', name: 'منچستریونایتد', nameEn: 'Manchester United', aliases: 'منچستر یونایتد شیاطین سرخ',
      fullName: 'Manchester United Football Club — باشگاه فوتبال منچستریونایتد',
      country: 'انگلیس', flag: '🇬🇧', founded: 1878,
      stadium: 'اولدترافورد (منچستر)', kit: 'قرمز',
      short: 'شیاطین سرخ اولدترافورد؛ میراث‌دار بازبی و فرگوسن با ۲۰ قهرمانی لیگ.',
      long: 'منچستریونایتد در سال ۱۸۷۸ با نام «نیوتون هیت» تأسیس شد و از ۱۹۰۲ نام کنونی را گرفت. شیاطین سرخ با سر مت بازبی و سپس سر الکس فرگوسن به غول فوتبال انگلیس تبدیل شدند و با ۲۰ قهرمانی، هم‌رده لیورپول پرافتخارترین تیم تاریخ لیگ انگلیس هستند.',
      note: 'تأسیس ۱۸۷۸ با نام نیوتون هیت؛ نام «منچستریونایتد» از سال ۱۹۰۲ استفاده می‌شود.',
      honors: {
        ucl:    { count: 3, last: '۲۰۰۷–۰۸' },
        league: { count: 20, name: 'لیگ انگلیس', last: '۲۰۱۲–۱۳' },
        cup:    { count: 13, name: 'جام حذفی انگلیس', last: '۲۰۲۳–۲۴' }
      },
      logo: { src: mw('2021/01/عکس-لوگوی-منچستر-یونایتد.jpg'), pos: '50% 49%' },
      banner: {
        thumb: mw('2022/06/والپیپر-استادیوم-اولدترافورد-1024x682.jpg'),
        full: mw('2022/06/والپیپر-استادیوم-اولدترافورد.jpg'),
        alt: 'ورزشگاه اولدترافورد، خانه منچستریونایتد'
      }
    },
    {
      id: 'manchester-city', name: 'منچسترسیتی', nameEn: 'Manchester City', aliases: 'منچستر سیتی شهروندان سیتی',
      fullName: 'Manchester City Football Club — باشگاه فوتبال منچسترسیتی',
      country: 'انگلیس', flag: '🇬🇧', founded: 1880,
      stadium: 'ورزشگاه اتحاد (منچستر)', kit: 'آبی آسمانی',
      short: 'شهروندان منچستر؛ سلطه‌گر سال‌های اخیر فوتبال انگلیس و فاتح سه‌گانه ۲۰۲۳.',
      long: 'منچسترسیتی ریشه در باشگاه «سنت مارکس» (۱۸۸۰) دارد و از ۱۸۹۴ با نام کنونی شناخته می‌شود. شهروندان در دهه اخیر با هدایت پپ گواردیولا به سلطه‌ای تاریخی رسیدند: ۴ قهرمانی پیاپی لیگ (۲۰۲۱ تا ۲۰۲۴) و سه‌گانه لیگ، جام حذفی و لیگ قهرمانان در فصل ۲۰۲۲–۲۳.',
      note: 'تأسیس ۱۸۸۰ با نام سنت مارکس؛ نام «منچسترسیتی» از سال ۱۸۹۴ استفاده می‌شود.',
      honors: {
        ucl:    { count: 1, last: '۲۰۲۲–۲۳' },
        league: { count: 10, name: 'لیگ انگلیس', last: '۲۰۲۳–۲۴' },
        cup:    { count: 7, name: 'جام حذفی انگلیس', last: '۲۰۲۲–۲۳' }
      },
      logo: { src: mw('2021/01/پس-زمینه-موبایل-لوگوی-منچسترسی‌تی.jpg'), pos: '50% 48%' },
      banner: {
        thumb: mw('2022/06/عکس-والپیپر-ورزشگاه-منچستر-سیتی-1024x683.jpg'),
        full: mw('2022/06/عکس-والپیپر-ورزشگاه-منچستر-سیتی.jpg'),
        alt: 'ورزشگاه اتحاد، خانه منچسترسیتی'
      }
    },
    {
      id: 'liverpool', name: 'لیورپول', nameEn: 'Liverpool', aliases: 'قرمزها آنفیلد لیور',
      fullName: 'Liverpool Football Club — باشگاه فوتبال لیورپول',
      country: 'انگلیس', flag: '🇬🇧', founded: 1892,
      stadium: 'آنفیلد (لیورپول)', kit: 'قرمز',
      short: 'قرمزهای آنفیلد؛ پرافتخارترین تیم انگلیس در اروپا با ۶ قهرمانی.',
      long: 'لیورپول در سال ۱۸۹۲ تأسیس شد و آنفیلد با سرود «هرگز تنها قدم نخواهی زد» یکی از سخت‌ترین ورزشگاه‌های اروپا برای رقباست. قرمزها با ۶ قهرمانی، پرافتخارترین تیم انگلیس در لیگ قهرمانان هستند و در فصل ۲۰۲۴–۲۵ بیستمین قهرمانی لیگ خود را جشن گرفتند.',
      note: '',
      honors: {
        ucl:    { count: 6, last: '۲۰۱۸–۱۹' },
        league: { count: 20, name: 'لیگ انگلیس', last: '۲۰۲۴–۲۵' },
        cup:    { count: 8, name: 'جام حذفی انگلیس', last: '۲۰۲۱–۲۲' }
      },
      logo: { src: mw('2021/01/لوگوی-لیورپول.jpg'), pos: '50% 54%' },
      banner: {
        thumb: mw('2022/06/والپیپر-ورزشگاه-آنفیلد-1024x576.jpg'),
        full: mw('2022/06/والپیپر-ورزشگاه-آنفیلد.jpg'),
        alt: 'ورزشگاه آنفیلد، خانه لیورپول'
      }
    },
    {
      id: 'bayern-munich', name: 'بایرن مونیخ', nameEn: 'Bayern Munich', aliases: 'بایرن باواریا مونیخ',
      fullName: 'Fußball-Club Bayern München — باشگاه فوتبال بایرن مونیخ',
      country: 'آلمان', flag: '🇩🇪', founded: 1900,
      stadium: 'آلیانتس آرنا (مونیخ)', kit: 'قرمز',
      short: 'غول باواریا؛ رکورددار بوندس‌لیگا و فاتح شش‌گانه تاریخی سال ۲۰۲۰.',
      long: 'بایرن مونیخ در سال ۱۹۰۰ تأسیس شد و بی‌رقیب‌ترین قدرت فوتبال آلمان است؛ ۳۴ قهرمانی بوندس‌لیگا و ۶ قهرمانی اروپا. باواریایی‌ها در سال ۲۰۲۰ با کسب تمام جام‌های ممکن، شش‌گانه تاریخی فوتبال را کامل کردند.',
      note: 'شمار لیگ، قهرمانی‌های بوندس‌لیگا (از ۱۹۶۳) است؛ مجموع قهرمانی‌های آلمان با احتساب عنوان ۱۹۳۲ برابر ۳۴ است.',
      honors: {
        ucl:    { count: 6, last: '۲۰۱۹–۲۰' },
        league: { count: 34, name: 'بوندس‌لیگا', last: '۲۰۲۴–۲۵' },
        cup:    { count: 20, name: 'جام حذفی آلمان', last: '۲۰۱۹–۲۰' }
      },
      logo: { src: mw('2021/01/والپیپر-لوگوی-تیم-فوتبال-بایرن-مونیخ-آلمان.jpg'), pos: '50% 50%' },
      banner: {
        thumb: mw('2022/06/ورزشگاه-بایرن-مونیخ-آلمان-1024x576.jpg'),
        full: mw('2022/06/ورزشگاه-بایرن-مونیخ-آلمان.jpg'),
        alt: 'ورزشگاه آلیانتس آرنا، خانه بایرن مونیخ'
      }
    },
    {
      id: 'psg', name: 'پاری سن ژرمن', nameEn: 'Paris Saint Germain PSG', aliases: 'پاریس پی اس جی پاریسی‌ها',
      fullName: 'Paris Saint-Germain Football Club — باشگاه فوتبال پاری سن ژرمن',
      country: 'فرانسه', flag: '🇫🇷', founded: 1970,
      stadium: 'پارک دو پرنس (پاریس)', kit: 'سرمه‌ای و قرمز',
      short: 'ابرقدرت پاریس؛ فاتح نخستین لیگ قهرمانان تاریخ خود در فصل ۲۰۲۴–۲۵.',
      long: 'پاری سن ژرمن در سال ۱۹۷۰ از ادغام دو باشگاه پاریسی زاده شد و پس از سرمایه‌گذاری قطر در ۲۰۱۱ به ابرقدرت فوتبال فرانسه تبدیل شد. پاریسی‌ها در فصل ۲۰۲۴–۲۵ با پیروزی ۵ بر صفر مقابل اینتر در فینال مونیخ، نخستین لیگ قهرمانان تاریخ خود را بالای سر بردند.',
      note: '',
      honors: {
        ucl:    { count: 1, last: '۲۰۲۴–۲۵' },
        league: { count: 13, name: 'لیگ ۱ فرانسه', last: '۲۰۲۴–۲۵' },
        cup:    { count: 16, name: 'جام حذفی فرانسه', last: '۲۰۲۴–۲۵' }
      },
      logo: { src: mw('2021/01/والپیپر-لوگوی-پاریسن-ژرمن.jpg'), pos: '50% 61%' },
      banner: {
        thumb: mw('2022/06/والپیپر-ورزشگاه-پاریسن-ژرمن-1024x530.jpg'),
        full: mw('2022/06/والپیپر-ورزشگاه-پاریسن-ژرمن.jpg'),
        alt: 'ورزشگاه پارک دو پرنس، خانه پاری سن ژرمن'
      }
    },
    {
      id: 'juventus', name: 'یوونتوس', nameEn: 'Juventus Juve', aliases: 'یووه بانوی پیر بیانکونری تورین',
      fullName: 'Juventus Football Club — باشگاه فوتبال یوونتوس',
      country: 'ایتالیا', flag: '🇮🇹', founded: 1897,
      stadium: 'آلیانتس استادیوم (تورین)', kit: 'راه‌راه سیاه و سفید',
      short: 'بانوی پیر تورین؛ پرافتخارترین تیم تاریخ سری آ با ۳۶ عنوان لیگ.',
      long: 'یوونتوس در سال ۱۸۹۷ در تورین تأسیس شد و «بانوی پیر» فوتبال ایتالیا لقب دارد. بیانکونری با ۳۶ عنوان لیگ، پرافتخارترین تیم سری آ است و بین فصل‌های ۲۰۱۱ تا ۲۰۲۰ رکورد ۹ قهرمانی پیاپی لیگ را ثبت کرد.',
      note: '۳۶ قهرمانی لیگ؛ دو عنوان ۲۰۰۵ و ۲۰۰۶ در پی پرونده کالچوپولی پس گرفته شد.',
      honors: {
        ucl:    { count: 2, last: '۱۹۹۵–۹۶' },
        league: { count: 36, name: 'سری آ ایتالیا', last: '۲۰۱۹–۲۰' },
        cup:    { count: 15, name: 'جام حذفی ایتالیا', last: '۲۰۲۳–۲۴' }
      },
      logo: { src: mw('2021/01/عکس-بزرگ-لوگوی-یوونتوس-برای-بک-گراند.jpg'), pos: '48% 45%' },
      banner: {
        thumb: mw('2021/01/هواداران-یوونتوس-587x1024.jpg'),
        full: mw('2021/01/هواداران-یوونتوس.jpg'),
        alt: 'هواداران باشگاه یوونتوس'
      }
    }
  ];
    /* ---------------- تم تاریک / روشن ---------------- */
    const root = document.documentElement;
    const themeBtn = $('#themeToggle');
  
    const applyTheme = t => {
      root.setAttribute('data-theme', t);
      themeBtn.setAttribute('aria-pressed', String(t === 'light'));
    };
  
    applyTheme(root.getAttribute('data-theme') || 'dark');
  
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('fz-theme', next);
      } catch (e) {
        /* بدون ذخیره‌سازی ادامه بده */
      }
    });
  
    /* ---------------- هدر و منوی موبایل ---------------- */
    const header = $('#siteHeader');
    const nav = $('#mainNav');
    const menuBtn = $('#menuToggle');
  
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
  
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    $$('.nav-link').forEach(a => a.addEventListener('click', () => setMenu(false)));
  
    document.addEventListener('click', e => {
      if (nav.classList.contains('open') &&
          !e.target.closest('.main-nav') &&
          !e.target.closest('#menuToggle')) {
        setMenu(false);
      }
    });
  
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    /* ---------------- هایلایت لینک فعال منو ---------------- */
    if ('IntersectionObserver' in window) {
      const links = $$('.nav-link');
  
      const navIO = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            links.forEach(l => {
              l.classList.toggle(
                'is-active',
                l.getAttribute('href') === '#' + en.target.id
              );
            });
          }
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
  
      ['home', 'clubs', 'honors', 'about'].forEach(id => {
        const el = document.getElementById(id);
        if (el) navIO.observe(el);
      });
    }
  
    /* ---------------- جست‌وجو، فیلتر و رندر کارت‌ها ---------------- */
    const grid = $('#clubsGrid');
    const empty = $('#emptyState');
    const countEl = $('#resultCount');
    const searchInput = $('#searchInput');
    const chipsBox = $('#countryFilters');
    const resetBtn = $('#resetFilters');
  
    const state = { q: '', country: 'all' };
  
    const normalize = s => String(s).toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200e\u200f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  
    const cardHTML = c => `
      <article class="club-card" data-id="${c.id}">
        <div class="club-media">
          <img src="${c.banner.thumb}" alt="${c.banner.alt}"
               loading="lazy" data-fallback="assets/images/fallback.svg">
          <img class="club-logo" src="${c.logo.src}"
               alt="لوگوی ${c.name}" loading="lazy"
               style="object-position:${c.logo.pos}"
               data-fallback="assets/logos/${c.id}.svg">
        </div>
        <div class="club-body">
          <h3>${c.name}</h3>
          <p class="club-meta">
            <span>${c.flag} ${c.country}</span>
            <span>تأسیس: ${toFa(c.founded)}</span>
          </p>
          <p class="club-desc">${c.short}</p>
          <button class="btn btn-primary more-btn" type="button"
                  data-id="${c.id}">اطلاعات بیشتر</button>
        </div>
      </article>`;
  
    function renderClubs() {
      const q = normalize(state.q);
  
      const list = CLUBS.filter(c =>
        (state.country === 'all' || c.country === state.country) &&
        (!q || normalize(
          c.name + ' ' + c.nameEn + ' ' + c.aliases + ' ' + c.country
        ).includes(q))
      );
  
      grid.innerHTML = list.map(cardHTML).join('');
      grid.hidden = list.length === 0;
      empty.hidden = list.length > 0;
  
      countEl.textContent = list.length
        ? toFa(list.length) + ' باشگاه نمایش داده می‌شود'
        : '';
    }
  
    function renderChips() {
      const countries = ['all', ...new Set(CLUBS.map(c => c.country))];
  
      chipsBox.innerHTML = countries.map(c =>
        `<button type="button"
                 class="chip${c === state.country ? ' is-active' : ''}"
                 data-country="${c}"
                 aria-pressed="${c === state.country}">
          ${c === 'all' ? 'همه کشورها' : c}
        </button>`
      ).join('');
    }
  
    chipsBox.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
  
      state.country = btn.dataset.country;
  
      $$('.chip', chipsBox).forEach(ch => {
        const on = ch === btn;
        ch.classList.toggle('is-active', on);
        ch.setAttribute('aria-pressed', String(on));
      });
  
      renderClubs();
    });
  
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value;
      renderClubs();
    });
  
    resetBtn.addEventListener('click', () => {
      state.q = '';
      state.country = 'all';
      searchInput.value = '';
  
      renderChips();
      renderClubs();
      searchInput.focus();
    });
  
    grid.addEventListener('click', e => {
      const btn = e.target.closest('.more-btn');
      if (btn) openModal(btn.dataset.id);
    });
  
    /* ---------------- پنجره Modal ---------------- */
    const overlay = $('#modalOverlay');
    const modalClose = $('#modalClose');
  
    let lastFocus = null;
    let hideTimer = null;
  
    function openModal(id) {
      const c = CLUBS.find(x => x.id === id);
      if (!c) return;
  
      clearTimeout(hideTimer);
  
      const banner = $('#modalBanner');
      const logo = $('#modalLogo');
  
      delete banner.dataset.fallbackApplied;
      banner.dataset.fallback = 'assets/images/fallback.svg';
      banner.src = c.banner.full;
      banner.alt = c.banner.alt;
  
      delete logo.dataset.fallbackApplied;
      logo.dataset.fallback = 'assets/logos/' + c.id + '.svg';
      logo.src = c.logo.src;
      logo.alt = 'لوگوی ' + c.name;
      logo.style.objectPosition = c.logo.pos;
  
      $('#modalTitle').textContent = c.name;
      $('#modalFullName').textContent = c.fullName;
      $('#modalCountry').textContent = c.flag + ' ' + c.country;
      $('#modalFounded').textContent = toFa(c.founded) + ' میلادی';
      $('#modalStadium').textContent = c.stadium;
      $('#modalKit').textContent = c.kit;
      $('#modalDesc').textContent = c.long;
  
      const h = c.honors;
  
      $('#modalHonors').innerHTML = `
        <li>
          <span>🏆 لیگ قهرمانان اروپا</span>
          <strong>${toFa(h.ucl.count)} قهرمانی
            <small>(آخرین: ${h.ucl.last})</small>
          </strong>
        </li>
        <li>
          <span>🏅 ${h.league.name}</span>
          <strong>${toFa(h.league.count)} قهرمانی
            <small>(آخرین: ${h.league.last})</small>
          </strong>
        </li>
        <li>
          <span>🥇 ${h.cup.name}</span>
          <strong>${toFa(h.cup.count)} قهرمانی
            <small>(آخرین: ${h.cup.last})</small>
          </strong>
        </li>`;
  
      const note = $('#modalNote');
      note.textContent = c.note || '';
      note.hidden = !c.note;
  
      lastFocus = document.activeElement;
      overlay.hidden = false;
  
      requestAnimationFrame(() => overlay.classList.add('is-open'));
  
      document.body.classList.add('no-scroll');
      modalClose.focus();
    }
  
    function closeModal() {
      overlay.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
  
      hideTimer = setTimeout(() => {
        overlay.hidden = true;
      }, 250);
  
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }
  
    modalClose.addEventListener('click', closeModal);
  
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!overlay.hidden) closeModal();
        else setMenu(false);
      }
  
      if (e.key === 'Tab' && !overlay.hidden) {
        const f = $$('button, a[href]', overlay).filter(el => !el.disabled);
        if (!f.length) return;
  
        const first = f[0];
        const last = f[f.length - 1];
  
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  
    /* ---------------- بخش افتخارات ---------------- */
    function renderHonors() {
      const panels = [
        {
          el: $('#uclList'),
          get: c => c.honors.ucl,
          sub: h => 'آخرین قهرمانی: ' + h.last
        },
        {
          el: $('#leagueList'),
          get: c => c.honors.league,
          sub: h => h.name + ' · آخرین: ' + h.last
        },
        {
          el: $('#cupList'),
          get: c => c.honors.cup,
          sub: h => h.name + ' · آخرین: ' + h.last
        }
      ];
  
      panels.forEach(p => {
        const rows = CLUBS
          .map(c => ({ c, h: p.get(c) }))
          .sort((a, b) => b.h.count - a.h.count);
  
        const max = rows[0].h.count;
  
        p.el.innerHTML = rows.map((r, i) => {
          const w = Math.max(6, Math.round(r.h.count / max * 100));
  
          return `<li>
            <span class="rank">${toFa(i + 1)}</span>
            <div class="honor-info">
              <div class="honor-top">
                <span class="honor-name">${r.c.name}</span>
                <strong class="honor-count">${toFa(r.h.count)}</strong>
              </div>
              <div class="honor-bar">
                <span style="--w:${w}%"></span>
              </div>
              <small class="honor-last">${p.sub(r.h)}</small>
            </div>
          </li>`;
        }).join('');
      });
  
      const panelEls = $$('.honor-panel');
  
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              en.target.classList.add('in-view');
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0.25 });
  
        panelEls.forEach(p => io.observe(p));
      } else {
        panelEls.forEach(p => p.classList.add('in-view'));
      }
    }
  
    /* ---------------- آمار Hero، سال جاری و بازگشت به بالا ---------------- */
    $('#statClubs').textContent = toFa(CLUBS.length);
    $('#statCountries').textContent = toFa(
      new Set(CLUBS.map(c => c.country)).size
    );
    $('#statUcl').textContent = toFa(
      CLUBS.reduce((s, c) => s + c.honors.ucl.count, 0)
    );
  
    const now = new Date();
    $('#yearEn').textContent = toFa(now.getFullYear());
  
    try {
      const faYear = new Intl.DateTimeFormat(
        'fa-IR-u-ca-persian',
        { year: 'numeric' }
      ).format(now);
  
      const digits = (faYear.match(/[۰-۹0-9]+/g) || []).join('');
  
      $('#yearFa').textContent = digits || toFa(now.getFullYear() - 621);
    } catch (e) {
      $('#yearFa').textContent = toFa(now.getFullYear() - 621);
    }
  
    $('#backToTop').addEventListener('click', () => {
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
  
      window.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth'
      });
    });
  
    /* ---------------- جایگزین خودکار تصاویر لودنشده ---------------- */
    document.addEventListener('error', e => {
      const t = e.target;
  
      if (
        t &&
        t.tagName === 'IMG' &&
        t.dataset.fallback &&
        !t.dataset.fallbackApplied
      ) {
        t.dataset.fallbackApplied = '1';
        t.src = t.dataset.fallback;
      }
    }, true);
  
    /* ---------------- شروع ---------------- */
    renderChips();
    renderClubs();
    renderHonors();
  })();
    /* ---------------- تم تاریک / روشن ---------------- */
    const root = document.documentElement;
    const themeBtn = $('#themeToggle');
  
    const applyTheme = t => {
      root.setAttribute('data-theme', t);
      themeBtn.setAttribute('aria-pressed', String(t === 'light'));
    };
  
    applyTheme(root.getAttribute('data-theme') || 'dark');
  
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('fz-theme', next);
      } catch (e) {
        /* بدون ذخیره‌سازی ادامه بده */
      }
    });
  
    /* ---------------- هدر و منوی موبایل ---------------- */
    const header = $('#siteHeader');
    const nav = $('#mainNav');
    const menuBtn = $('#menuToggle');
  
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
  
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    $$('.nav-link').forEach(a => a.addEventListener('click', () => setMenu(false)));
  
    document.addEventListener('click', e => {
      if (nav.classList.contains('open') &&
          !e.target.closest('.main-nav') &&
          !e.target.closest('#menuToggle')) {
        setMenu(false);
      }
    });
  
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    /* ---------------- هایلایت لینک فعال منو ---------------- */
    if ('IntersectionObserver' in window) {
      const links = $$('.nav-link');
  
      const navIO = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            links.forEach(l => {
              l.classList.toggle(
                'is-active',
                l.getAttribute('href') === '#' + en.target.id
              );
            });
          }
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
  
      ['home', 'clubs', 'honors', 'about'].forEach(id => {
        const el = document.getElementById(id);
        if (el) navIO.observe(el);
      });
    }
  
    /* ---------------- جست‌وجو، فیلتر و رندر کارت‌ها ---------------- */
    const grid = $('#clubsGrid');
    const empty = $('#emptyState');
    const countEl = $('#resultCount');
    const searchInput = $('#searchInput');
    const chipsBox = $('#countryFilters');
    const resetBtn = $('#resetFilters');
  
    const state = { q: '', country: 'all' };
  
    const normalize = s => String(s).toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200e\u200f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  
    const cardHTML = c => `
      <article class="club-card" data-id="${c.id}">
        <div class="club-media">
          <img src="${c.banner.thumb}" alt="${c.banner.alt}"
               loading="lazy" data-fallback="assets/images/fallback.svg">
          <img class="club-logo" src="${c.logo.src}"
               alt="لوگوی ${c.name}" loading="lazy"
               style="object-position:${c.logo.pos}"
               data-fallback="assets/logos/${c.id}.svg">
        </div>
        <div class="club-body">
          <h3>${c.name}</h3>
          <p class="club-meta">
            <span>${c.flag} ${c.country}</span>
            <span>تأسیس: ${toFa(c.founded)}</span>
          </p>
          <p class="club-desc">${c.short}</p>
          <button class="btn btn-primary more-btn" type="button"
                  data-id="${c.id}">اطلاعات بیشتر</button>
        </div>
      </article>`;
  
    function renderClubs() {
      const q = normalize(state.q);
  
      const list = CLUBS.filter(c =>
        (state.country === 'all' || c.country === state.country) &&
        (!q || normalize(
          c.name + ' ' + c.nameEn + ' ' + c.aliases + ' ' + c.country
        ).includes(q))
      );
  
      grid.innerHTML = list.map(cardHTML).join('');
      grid.hidden = list.length === 0;
      empty.hidden = list.length > 0;
  
      countEl.textContent = list.length
        ? toFa(list.length) + ' باشگاه نمایش داده می‌شود'
        : '';
    }
  
    function renderChips() {
      const countries = ['all', ...new Set(CLUBS.map(c => c.country))];
  
      chipsBox.innerHTML = countries.map(c =>
        `<button type="button"
                 class="chip${c === state.country ? ' is-active' : ''}"
                 data-country="${c}"
                 aria-pressed="${c === state.country}">
          ${c === 'all' ? 'همه کشورها' : c}
        </button>`
      ).join('');
    }
  
    chipsBox.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
  
      state.country = btn.dataset.country;
  
      $$('.chip', chipsBox).forEach(ch => {
        const on = ch === btn;
        ch.classList.toggle('is-active', on);
        ch.setAttribute('aria-pressed', String(on));
      });
  
      renderClubs();
    });
  
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value;
      renderClubs();
    });
  
    resetBtn.addEventListener('click', () => {
      state.q = '';
      state.country = 'all';
      searchInput.value = '';
  
      renderChips();
      renderClubs();
      searchInput.focus();
    });
  
    grid.addEventListener('click', e => {
      const btn = e.target.closest('.more-btn');
      if (btn) openModal(btn.dataset.id);
    });
  
    /* ---------------- پنجره Modal ---------------- */
    const overlay = $('#modalOverlay');
    const modalClose = $('#modalClose');
  
    let lastFocus = null;
    let hideTimer = null;
  
    function openModal(id) {
      const c = CLUBS.find(x => x.id === id);
      if (!c) return;
  
      clearTimeout(hideTimer);
  
      const banner = $('#modalBanner');
      const logo = $('#modalLogo');
  
      delete banner.dataset.fallbackApplied;
      banner.dataset.fallback = 'assets/images/fallback.svg';
      banner.src = c.banner.full;
      banner.alt = c.banner.alt;
  
      delete logo.dataset.fallbackApplied;
      logo.dataset.fallback = 'assets/logos/' + c.id + '.svg';
      logo.src = c.logo.src;
      logo.alt = 'لوگوی ' + c.name;
      logo.style.objectPosition = c.logo.pos;
  
      $('#modalTitle').textContent = c.name;
      $('#modalFullName').textContent = c.fullName;
      $('#modalCountry').textContent = c.flag + ' ' + c.country;
      $('#modalFounded').textContent = toFa(c.founded) + ' میلادی';
      $('#modalStadium').textContent = c.stadium;
      $('#modalKit').textContent = c.kit;
      $('#modalDesc').textContent = c.long;
  
      const h = c.honors;
  
      $('#modalHonors').innerHTML = `
        <li>
          <span>🏆 لیگ قهرمانان اروپا</span>
          <strong>${toFa(h.ucl.count)} قهرمانی
            <small>(آخرین: ${h.ucl.last})</small>
          </strong>
        </li>
        <li>
          <span>🏅 ${h.league.name}</span>
          <strong>${toFa(h.league.count)} قهرمانی
            <small>(آخرین: ${h.league.last})</small>
          </strong>
        </li>
        <li>
          <span>🥇 ${h.cup.name}</span>
          <strong>${toFa(h.cup.count)} قهرمانی
            <small>(آخرین: ${h.cup.last})</small>
          </strong>
        </li>`;
  
      const note = $('#modalNote');
      note.textContent = c.note || '';
      note.hidden = !c.note;
  
      lastFocus = document.activeElement;
      overlay.hidden = false;
  
      requestAnimationFrame(() => overlay.classList.add('is-open'));
  
      document.body.classList.add('no-scroll');
      modalClose.focus();
    }
  
    function closeModal() {
      overlay.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
  
      hideTimer = setTimeout(() => {
        overlay.hidden = true;
      }, 250);
  
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }
  
    modalClose.addEventListener('click', closeModal);
  
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!overlay.hidden) closeModal();
        else setMenu(false);
      }
  
      if (e.key === 'Tab' && !overlay.hidden) {
        const f = $$('button, a[href]', overlay).filter(el => !el.disabled);
        if (!f.length) return;
  
        const first = f[0];
        const last = f[f.length - 1];
  
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  
    /* ---------------- بخش افتخارات ---------------- */
    function renderHonors() {
      const panels = [
        {
          el: $('#uclList'),
          get: c => c.honors.ucl,
          sub: h => 'آخرین قهرمانی: ' + h.last
        },
        {
          el: $('#leagueList'),
          get: c => c.honors.league,
          sub: h => h.name + ' · آخرین: ' + h.last
        },
        {
          el: $('#cupList'),
          get: c => c.honors.cup,
          sub: h => h.name + ' · آخرین: ' + h.last
        }
      ];
  
      panels.forEach(p => {
        const rows = CLUBS
          .map(c => ({ c, h: p.get(c) }))
          .sort((a, b) => b.h.count - a.h.count);
  
        const max = rows[0].h.count;
  
        p.el.innerHTML = rows.map((r, i) => {
          const w = Math.max(6, Math.round(r.h.count / max * 100));
  
          return `<li>
            <span class="rank">${toFa(i + 1)}</span>
            <div class="honor-info">
              <div class="honor-top">
                <span class="honor-name">${r.c.name}</span>
                <strong class="honor-count">${toFa(r.h.count)}</strong>
              </div>
              <div class="honor-bar">
                <span style="--w:${w}%"></span>
              </div>
              <small class="honor-last">${p.sub(r.h)}</small>
            </div>
          </li>`;
        }).join('');
      });
  
      const panelEls = $$('.honor-panel');
  
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              en.target.classList.add('in-view');
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0.25 });
  
        panelEls.forEach(p => io.observe(p));
      } else {
        panelEls.forEach(p => p.classList.add('in-view'));
      }
    }
  
    /* ---------------- آمار Hero، سال جاری و بازگشت به بالا ---------------- */
    $('#statClubs').textContent = toFa(CLUBS.length);
    $('#statCountries').textContent = toFa(
      new Set(CLUBS.map(c => c.country)).size
    );
    $('#statUcl').textContent = toFa(
      CLUBS.reduce((s, c) => s + c.honors.ucl.count, 0)
    );
  
    const now = new Date();
    $('#yearEn').textContent = toFa(now.getFullYear());
  
    try {
      const faYear = new Intl.DateTimeFormat(
        'fa-IR-u-ca-persian',
        { year: 'numeric' }
      ).format(now);
  
      const digits = (faYear.match(/[۰-۹0-9]+/g) || []).join('');
  
      $('#yearFa').textContent = digits || toFa(now.getFullYear() - 621);
    } catch (e) {
      $('#yearFa').textContent = toFa(now.getFullYear() - 621);
    }
  
    $('#backToTop').addEventListener('click', () => {
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
  
      window.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth'
      });
    });
  
    /* ---------------- جایگزین خودکار تصاویر لودنشده ---------------- */
    document.addEventListener('error', e => {
      const t = e.target;
  
      if (
        t &&
        t.tagName === 'IMG' &&
        t.dataset.fallback &&
        !t.dataset.fallbackApplied
      ) {
        t.dataset.fallbackApplied = '1';
        t.src = t.dataset.fallback;
      }
    }, true);
  
    /* ---------------- شروع ---------------- */
    renderChips();
    renderClubs();
    renderHonors();
  ;