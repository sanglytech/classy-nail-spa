// Classy Nails & Spa: the small amount of script the page needs.
// Everything here is an enhancement; the page reads completely without it.

/* 1. Reveal once, as things enter the viewport. Never leaves content hidden. */
(() => {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;
  if (!('IntersectionObserver' in window)) return targets.forEach((el) => el.classList.add('is-in'));
  // A shutter starts fully clipped, and a fully clipped element never reports as intersecting,
  // so a shutter is watched through its parent.
  const watched = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        watched.get(entry.target)?.forEach((el) => el.classList.add('is-in'));
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => {
    const anchor = el.classList.contains('shutter') ? el.parentElement : el;
    if (!watched.has(anchor)) watched.set(anchor, []);
    watched.get(anchor).push(el);
    io.observe(anchor);
  });
  addEventListener('load', () =>
    setTimeout(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 2500),
  );
})();

/* 2. Open now? Worked out in the salon's own time zone, whatever the visitor's. */
(() => {
  const els = [...document.querySelectorAll('[data-open-status]')];
  const rows = [...document.querySelectorAll('[data-days]')];
  const hours = window.__hours;
  if (!els.length || !hours) return;
  // 9:30 AM, 7 PM: the way a clock time is written in the United States.
  const clock = (m) => {
    const h = Math.floor(m / 60);
    const min = m % 60 ? `:${String(m % 60).padStart(2, '0')}` : '';
    return `${((h + 11) % 12) + 1}${min} ${h < 12 ? 'AM' : 'PM'}`;
  };
  const say = (text) => els.forEach((el) => (el.textContent = text));
  const update = () => {
    let parts;
    try {
      parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      }).formatToParts(new Date());
    } catch {
      return;
    }
    const get = (type) => parts.find((p) => p.type === type)?.value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const now = Number(get('hour')) * 60 + Number(get('minute'));
    if (day < 0 || Number.isNaN(now)) return;
    const today = hours[day];
    const tomorrow = hours[(day + 1) % 7];
    if (now >= today.open && now < today.close) say(`Open now until ${clock(today.close)}`);
    else if (now < today.open) say(`Closed now, opens today at ${clock(today.open)}`);
    else say(`Closed now, opens ${tomorrow.day} at ${clock(tomorrow.open)}`);
    rows.forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(day))));
  };
  update();
  setInterval(update, 60_000);
})();

/* 3. The running total: tap a service or package anywhere on the page and it is added up. */
(() => {
  const bar = document.getElementById('tally');
  const picks = [...document.querySelectorAll('.pick')];
  if (!bar || !picks.length) return;
  const count = document.getElementById('tally-count');
  const names = document.getElementById('tally-names');
  const total = document.getElementById('tally-total');
  const KEY = 'classy-visit';
  let chosen = new Set();
  try {
    chosen = new Set(JSON.parse(sessionStorage.getItem(KEY) || '[]'));
  } catch {}

  const render = () => {
    const on = picks.filter((b) => chosen.has(b.dataset.item));
    picks.forEach((b) => b.setAttribute('aria-pressed', String(chosen.has(b.dataset.item))));
    const sum = on.reduce((n, b) => n + Number(b.dataset.price), 0);
    const from = on.some((b) => b.dataset.plus);
    count.textContent = on.length === 1 ? '1 service' : `${on.length} services`;
    names.textContent = on.map((b) => b.dataset.name).join(', ');
    total.textContent = `${from ? 'From ' : ''}$${sum}`;
    bar.classList.toggle('is-on', on.length > 0);
    bar.inert = on.length === 0;
    document.body.style.paddingBottom = on.length ? `${bar.offsetHeight}px` : '';
    try {
      sessionStorage.setItem(KEY, JSON.stringify([...chosen]));
    } catch {}
  };

  picks.forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.item;
      chosen.has(id) ? chosen.delete(id) : chosen.add(id);
      render();
    }),
  );
  document.getElementById('tally-clear')?.addEventListener('click', () => {
    chosen.clear();
    render();
  });
  render();
})();

/* 4. The menu's photograph follows the group you are reading, or the one you point at. */
(() => {
  const imgs = [...document.querySelectorAll('[data-preview-img]')];
  const links = [...document.querySelectorAll('.menu__index a')];
  const groups = [...document.querySelectorAll('.menu .group')];
  if (!imgs.length) return;
  const show = (key, groupId) => {
    imgs.forEach((img) => img.classList.toggle('is-on', img.dataset.previewImg === key));
    links.forEach((a) => a.classList.toggle('is-on', a.getAttribute('href') === `#${groupId}`));
  };
  links.forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    a.addEventListener('pointerenter', () => show(a.dataset.preview, id));
    a.addEventListener('focus', () => show(a.dataset.preview, id));
  });
  groups.forEach((g) => g.addEventListener('pointerenter', () => show(g.dataset.preview, g.id)));
  // Without a pointer, the group crossing the middle of the screen leads.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).pop();
        if (hit) show(hit.target.dataset.preview, hit.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    groups.forEach((g) => io.observe(g));
  }
})();
