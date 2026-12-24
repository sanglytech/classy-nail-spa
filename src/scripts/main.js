// Classy Nails & Spa: the small amount of script the page needs.
// Everything here is an enhancement; the page reads completely without it.

const phone = matchMedia('(max-width: 47.99em)');

/* 1. Reveal once, as things enter the viewport. Never leaves content hidden. */
(() => {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;
  if (!('IntersectionObserver' in window)) return targets.forEach((el) => el.classList.add('is-in'));
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => io.observe(el));
  const footer = document.querySelector('.footer');
  if (footer) io.observe(footer);
  addEventListener('load', () =>
    setTimeout(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 2500),
  );
})();

/* 1b. The story on the first screen: one photograph at a time, tap to move, hold to pause. */
(() => {
  const story = document.querySelector('[data-story]');
  if (!story) return;
  const slides = [...story.querySelectorAll('.story__slide')];
  const bars = [...story.querySelectorAll('.story__bars span')];
  if (slides.length < 2) return;
  let at = 0;
  let heldAt = 0;

  const load = (i) => {
    const img = slides[i].querySelector('img[data-src]');
    if (!img) return;
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  };
  const show = (i) => {
    at = (i + slides.length) % slides.length;
    load(at);
    load((at + 1) % slides.length);
    slides.forEach((slide, n) => {
      slide.classList.toggle('is-on', n === at);
      slide.setAttribute('aria-hidden', n === at ? 'false' : 'true');
    });
    bars.forEach((bar, n) => {
      bar.classList.toggle('is-done', n < at);
      bar.classList.remove('is-now');
    });
    void story.offsetWidth; // lets the bar start filling again from empty
    bars[at].classList.add('is-now');
  };

  // The bar's own animation is the clock: when it has filled, the next photograph takes over.
  bars.forEach((bar) =>
    bar.addEventListener('animationend', (e) => {
      if (e.animationName === 'fill' && bar === bars[at]) show(at + 1);
    }),
  );
  const tap = (step) => () => {
    if (heldAt && Date.now() - heldAt > 400) return; // that was a hold to pause, not a tap
    show(at + step);
  };
  story.querySelector('.story__tap--next').addEventListener('click', tap(1));
  story.querySelector('.story__tap--prev').addEventListener('click', tap(-1));

  story.addEventListener('pointerdown', () => {
    heldAt = Date.now();
    story.classList.add('is-paused');
  });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
    story.addEventListener(type, () => story.classList.remove('is-paused'));
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => story.classList.toggle('is-away', !entry.isIntersecting), { threshold: 0.2 }).observe(story);
  }

  const start = () => {
    show(0);
    setTimeout(() => slides.forEach((_, i) => load(i)), 2000);
  };
  if (document.readyState === 'complete') start();
  else addEventListener('load', start);
})();

/* 2. Open now? Worked out in the salon's own time zone, whatever the visitor's. */
(() => {
  const long = [...document.querySelectorAll('[data-open-status]')];
  const short = [...document.querySelectorAll('[data-open-short]')];
  const detail = [...document.querySelectorAll('[data-open-detail]')];
  const rows = [...document.querySelectorAll('[data-days]')];
  const hours = window.__hours;
  if (!hours) return;
  // 9:30 AM, 7 PM: the way a clock time is written in the United States.
  const clock = (m) => {
    const h = Math.floor(m / 60);
    const min = m % 60 ? `:${String(m % 60).padStart(2, '0')}` : '';
    return `${((h + 11) % 12) + 1}${min} ${h < 12 ? 'AM' : 'PM'}`;
  };
  const say = (els, text) => els.forEach((el) => (el.textContent = text));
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
    const open = now >= today.open && now < today.close;
    const next = open
      ? `until ${clock(today.close)}`
      : now < today.open
        ? `opens today at ${clock(today.open)}`
        : `opens ${tomorrow.day} at ${clock(tomorrow.open)}`;
    say(long, open ? `Open now ${next}` : `Closed now, ${next}`);
    say(detail, next[0].toUpperCase() + next.slice(1));
    say(short, open ? 'Open now' : 'Closed now');
    rows.forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(day))));
  };
  update();
  setInterval(update, 60_000);
})();

/* 3. Pedicures, picked by the minutes you have. Without script all six are simply listed. */
(() => {
  const tabs = [...document.querySelectorAll('.pedi__tab')];
  if (!tabs.length) return;
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const select = (i, focus) => {
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      panels[n].classList.toggle('is-on', n === i);
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) select((i + step + tabs.length) % tabs.length, true);
      else if (e.key === 'Home') select(0, true);
      else if (e.key === 'End') select(tabs.length - 1, true);
      else return;
      e.preventDefault();
    });
  });
  // A pedicure already in the visit is the one shown.
  window.__showPedicure = (id) => {
    const i = panels.findIndex((p) => p.querySelector(`[data-item="${id}"]`));
    if (i >= 0) select(i);
  };
})();

/* 4. The running total: tap a service anywhere on the page and it is added up. */
(() => {
  const bar = document.getElementById('tally');
  const picks = [...document.querySelectorAll('.pick')];
  if (!bar || !picks.length) return;
  const count = document.getElementById('tally-count');
  const total = document.getElementById('tally-total');
  const list = document.getElementById('tally-list');
  const sheet = document.getElementById('tally-sheet');
  const toggle = document.getElementById('tally-toggle');
  const see = toggle.querySelector('.tally__see');
  const groups = [...document.querySelectorAll('.menu .group')];
  const KEY = 'classy-visit';
  let chosen = new Set();
  try {
    chosen = new Set(JSON.parse(sessionStorage.getItem(KEY) || '[]'));
  } catch {}

  const openSheet = (open) => {
    sheet.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    see.textContent = open ? 'Hide list' : 'See list';
  };

  const render = () => {
    const on = picks.filter((b) => chosen.has(b.dataset.item));
    picks.forEach((b) => b.setAttribute('aria-pressed', String(chosen.has(b.dataset.item))));
    const sum = on.reduce((n, b) => n + Number(b.dataset.price), 0);
    const from = on.some((b) => b.dataset.plus);
    count.textContent = on.length === 1 ? '1 service in your visit' : `${on.length} services in your visit`;
    total.textContent = `${from ? 'From ' : ''}$${sum}`;
    list.replaceChildren(
      ...on.map((b) => {
        const li = document.createElement('li');
        const name = document.createElement('span');
        name.className = 'tally__item';
        name.textContent = b.dataset.name;
        const price = document.createElement('span');
        price.className = 'nums';
        price.textContent = `$${b.dataset.price}${b.dataset.plus ? '+' : ''}`;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'tally__remove';
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${b.dataset.name}`);
        remove.addEventListener('click', () => {
          chosen.delete(b.dataset.item);
          render();
        });
        li.append(name, price, remove);
        return li;
      }),
    );
    // Each group says how many of its prices are in the visit, so a closed group still shows it.
    groups.forEach((g) => {
      const n = g.querySelectorAll('.pick[aria-pressed="true"]').length;
      const el = g.querySelector('[data-count]');
      if (el) el.textContent = n ? `${n} added` : '';
    });
    if (!on.length) openSheet(false);
    bar.classList.toggle('is-on', on.length > 0);
    bar.inert = on.length === 0;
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
  toggle.addEventListener('click', () => openSheet(sheet.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) {
      openSheet(false);
      toggle.focus();
    }
  });
  document.getElementById('tally-clear')?.addEventListener('click', () => {
    chosen.clear();
    render();
  });
  render();
  const pedicure = picks.find((b) => b.classList.contains('pedi__add') && chosen.has(b.dataset.item));
  if (pedicure) window.__showPedicure?.(pedicure.dataset.item);
})();

/* 5. The menu: a link to a group opens it; the bar of names follows the group being read. */
(() => {
  const index = document.querySelector('.menu__index ul');
  const links = [...document.querySelectorAll('.menu__index a')];
  const groups = [...document.querySelectorAll('.menu .group')];
  if (!groups.length) return;

  const show = (group) => {
    links.forEach((a) => {
      const on = a.getAttribute('href') === `#${group.id}`;
      a.classList.toggle('is-on', on);
      // Keep the current name in view in the bar, without moving the page.
      if (on && index && index.scrollWidth > index.clientWidth) {
        index.scrollTo({ left: a.offsetLeft - index.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
      }
    });
  };

  // Any link on the page that points at a group opens that group before the browser scrolls to it.
  const openTarget = (hash) => {
    const group = hash && groups.find((g) => `#${g.id}` === hash);
    if (group) group.open = true;
    return group;
  };
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', () => {
      const group = openTarget(a.getAttribute('href'));
      // On a phone one group is open at a time when it is reached from the bar of names.
      if (group && phone.matches && a.closest('.menu__index')) groups.forEach((g) => g !== group && (g.open = false));
    }),
  );
  if (openTarget(location.hash)) document.querySelector(location.hash)?.scrollIntoView();

  links.forEach((a) => {
    const group = groups.find((g) => `#${g.id}` === a.getAttribute('href'));
    a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(group));
  });
  groups.forEach((g) => g.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(g)));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).pop();
        if (hit) show(hit.target);
      },
      { rootMargin: '-25% 0px -70% 0px' },
    );
    groups.forEach((g) => io.observe(g));
  }
})();
