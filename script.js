(() => {
  const menu = document.querySelector('button.menu');
  const links = document.querySelector('#links');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!links.contains(event.target) && event.target !== menu) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      showMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width:985px)').addEventListener('change', () => showMenu(false));

  const demo = document.getElementById('example');
  if (!demo) return;

  // The example is entirely local. It never contacts a buyer or submits a lead.
  const samples = [
    ['Packaging', '10,000 corrugated boxes', 'A retailer needs double-wall cartons, 18 × 12 × 12 inches, delivered to Austin, Texas in four weeks.', 'Can you quote by Friday?'],
    ['Machining', '600 aluminum housings', 'An equipment maker in Detroit needs CNC-machined 6061 aluminum housings. The first 50 are due in three weeks.', 'Can you review the drawing and quote by Tuesday?'],
    ['Textiles', '2,400 cotton aprons', 'A restaurant group in Boston wants navy aprons with an embroidered logo. Delivery is due in six weeks.', 'Can you provide a sample before production?'],
    ['Electronics', '500 assembled circuit boards', 'A Denver instrumentation firm needs four-layer boards with functional testing and delivery within five weeks.', 'Can you review the parts list this week?'],
    ['Construction', '150 steel door frames', 'A contractor needs galvanized frames for a warehouse in Phoenix. The first batch is due in 30 days.', 'Can you quote for two deliveries?'],
    ['Food & beverage', '5 tonnes of black pepper', 'A spice distributor in Chicago needs whole peppercorns in 25 kg bags, with a certificate of analysis.', 'Can you confirm your next shipping date?']
  ];
  const choices = demo.querySelector('[data-choice]');
  const outcome = demo.querySelector('.outcome');
  const pursue = demo.querySelector('[data-pursue]');
  const advance = demo.querySelector('[data-counter]');
  const replay = demo.querySelector('[data-replay]');
  const message = demo.querySelector('.reply');
  const replayLabel = [...replay.childNodes];
  let noMatch = false;
  let current = 0;
  let nextStep = null;
  function display(parts, decided = false) {
    ['sector', 'request', 'details', 'question'].forEach((id, i) => {
      document.getElementById(id).textContent = parts[i];
    });
    if (noMatch) {
      replay.replaceChildren(...replayLabel);
      noMatch = false;
    }
    nextStep = null;
    advance.hidden = true;
    choices.hidden = decided;
    outcome.hidden = !decided;
    message.classList.remove('changed');
    requestAnimationFrame(() => message.classList.add('changed'));
  }
  function select(index) {
    current = (index + samples.length) % samples.length;
    document.getElementById('position').textContent = current + 1;
    const [sector, ...request] = samples[current];
    display(['Sample request · ' + sector, ...request]);
  }
  document.querySelectorAll('[data-sample]').forEach(link => {
    link.addEventListener('click', () => select(Number(link.dataset.sample)));
  });
  demo.querySelector('[data-prev]').addEventListener('click', () => select(current - 1));
  demo.querySelector('[data-next]').addEventListener('click', () => select(current + 1));
  pursue.addEventListener('click', () => showDealStep(0));
  advance.addEventListener('click', () => showDealStep(nextStep));
  demo.querySelector('[data-skip]').addEventListener('click', () => {
    display(['You chose Skip', samples[current][1], 'Dash sets this request aside and keeps looking for other buyers.', 'No quote goes to this buyer.'], true);
    replay.focus({preventScroll:true});
  });
  replay.addEventListener('click', () => {
    if (noMatch) {
      minimum.selectedIndex = 0;
      updateBrief();
    } else select(current);
    pursue.focus({preventScroll:true});
  });

  // Keep the logos decorative. Only mount the original image files near the wall.
  const wall = document.querySelector('.wall');
  const motion = wall.querySelector('.motion');
  const matrix = wall.querySelector('.matrix');
  function mountLogos() {
    const columns = matrix.querySelector('template').content.cloneNode(true);
    for (const lane of columns.children) {
      lane.append(lane.firstElementChild.cloneNode(true));
    }
    matrix.replaceChildren(columns);
    motion.hidden = false;
  }
  if ('IntersectionObserver' in window) {
    const mount = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      mount.disconnect();
      mountLogos();
    });
    mount.observe(wall);
    new IntersectionObserver(([entry]) => {
      wall.classList.toggle('away', !entry.isIntersecting);
    }).observe(wall);
  } else {
    mountLogos();
  }
  motion.addEventListener('click', () => {
    const paused = wall.classList.toggle('paused');
    motion.setAttribute('aria-label', paused ? 'Play moving logos' : 'Pause moving logos');
  });
  // Local, illustrative requests. Changing the brief never sends the name or criteria.
  const briefs = [
    {
      unit:'boxes', min:5000, small:800, qty:10000, city:'Austin',
      fit:'Double-wall cartons', check:'Can you deliver to Austin in four weeks?',
      quote:10000, terms:'Two deliveries to Austin within four weeks.',
      revised:'One delivery to Austin within four weeks.'
    },
    {
      unit:'parts', min:300, small:60, qty:600, city:'Detroit',
      fit:'CNC-machined 6061 aluminum', check:'Can you deliver the first 50 parts in three weeks?',
      quote:18000, terms:'First 50 parts to Detroit in three weeks.',
      revised:'100 parts in the first delivery to Detroit in three weeks.'
    },
    {
      unit:'aprons', min:1200, small:100, qty:2400, city:'Boston',
      fit:'Cotton aprons with embroidery', check:'Can you send an embroidered sample first?',
      quote:12000, terms:'Approve a sample before production. Deliver to Boston within six weeks.',
      revised:'One embroidery design for all locations. Approve the sample first. Deliver to Boston within six weeks.'
    },
    {
      unit:'boards', min:250, small:40, qty:500, city:'Denver',
      fit:'Four-layer boards with testing', check:'Can you review the parts list this week?',
      quote:24000, terms:'Delivery to Denver within five weeks, with functional testing.',
      revised:'Use buyer-approved alternative components. Keep functional testing and deliver to Denver within five weeks.'
    },
    {
      unit:'frames', min:75, small:12, qty:150, city:'Phoenix',
      fit:'Galvanized steel frames', check:'Can you make the first delivery in 30 days?',
      quote:30000, terms:'Two deliveries to Phoenix. First batch within 30 days.',
      revised:'Both deliveries go to one Phoenix warehouse. First batch within 30 days.'
    },
    {
      unit:'kg', min:2500, small:500, qty:5000, city:'Chicago',
      fit:'Whole black pepper in 25 kg bags', check:'Can you supply a certificate of analysis?',
      quote:20000, terms:'Delivery to Chicago with a certificate of analysis.',
      revised:'Buyer collects all five tonnes. Certificate of analysis included.'
    }
  ];
  const byId = id => document.getElementById(id);
  const company = byId('company');
  const product = byId('product');
  const minimum = byId('minimum');
  const review = document.querySelector('.open-match');
  const reset = document.querySelector('.reset-limit');
  const numbers = new Intl.NumberFormat('en-US');
  const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});
  const amount = (value, unit) => numbers.format(value) + ' ' + unit;
  function personalize() {
    const name = company.value.trim();
    byId('client').textContent = name || 'Your business';
    byId('demo-name').textContent = name || 'WhatsApp example';
  }
  function showDealStep(step) {
    const brief = briefs[current];
    const item = samples[current][1];
    const quote = usd.format(brief.quote);
    const revisedQuote = usd.format(brief.quote * 0.97);
    const steps = [
      {
        parts: ['Sample quote', item, quote + ' USD. ' + brief.terms,
          'Dash drafted this quote. Check the price and delivery terms before it goes to the buyer.'],
        action: 'Approve sample quote'
      },
      {
        parts: ['Sample buyer reply', 'Can you take 8% off?',
          'The buyer received the approved quote and asked for a lower price.',
          'Review a lower price with different delivery or production terms.'],
        action: 'Review counteroffer'
      },
      {
        parts: ['Sample counteroffer', revisedQuote + ' USD',
          'Dash suggests 3% off with these terms. ' + brief.revised,
          'You approve the revised price and terms before the reply goes out.'],
        action: 'Approve sample reply'
      },
      {
        parts: ['Sample follow-up', 'Dash checks with the buyer',
          'Dash follows up to see if the buyer accepts your price and terms.',
          'The buyer decides whether to place the order.'],
        action: "See the buyer's decision"
      },
      {
        parts: ['Sample purchase order', revisedQuote + ' USD',
          'The buyer accepted the offer and issued a purchase order for ' + item + '.',
          brief.revised]
      }
    ];
    const {parts, action} = steps[step];
    display(parts, true);
    if (action) {
      nextStep = step + 1;
      advance.textContent = action;
      advance.hidden = false;
      advance.focus({preventScroll:true});
    } else {
      replay.focus({preventScroll:true});
    }
  }
  function updateBrief() {
    const index = Number(product.value);
    const brief = briefs[index];
    const cutoff = Number(minimum.value);
    const fits = cutoff <= brief.qty;
    byId('discard').textContent = amount(brief.small,brief.unit) + ' set aside';
    byId('reason').textContent = 'Your minimum is ' + amount(cutoff,brief.unit) + '.';
    byId('pick').textContent = samples[index][1];
    byId('why').textContent = fits ? brief.fit + ' for ' + brief.city + '. Meets your minimum.' :
      'Also below your minimum. Set aside.';
    byId('attention').textContent = fits ? 'One question before you quote' : 'No match overnight';
    byId('check').textContent = fits ? brief.check : 'Both requests were too small. Dash keeps looking.';
    byId('findings').classList.toggle('no-fit', !fits);
    review.hidden = !fits;
    reset.hidden = fits;
    if (fits) select(index);
    else {
      display(['Sample search', 'No match at this minimum', 'Neither sample request meets your minimum of ' + amount(cutoff,brief.unit) + '.', 'See another example or change the minimum above.'], true);
      byId('position').textContent = index + 1;
      current = index;
      replay.textContent = 'Lower my minimum';
      noMatch = true;
    }
  }
  function loadProduct() {
    const {unit, min, qty} = briefs[Number(product.value)];
    minimum.replaceChildren(...[min, qty, qty + min].map(value =>
      new Option(amount(value,unit), String(value))));
    updateBrief();
  }
  company.addEventListener('input', personalize);
  product.addEventListener('change', loadProduct);
  minimum.addEventListener('change', updateBrief);
  review.addEventListener('click', () => select(Number(product.value)));
  reset.addEventListener('click', () => {
    minimum.selectedIndex = 0;
    updateBrief();
    minimum.focus({preventScroll:true});
  });
  document.querySelector('.customize').hidden = false;
  personalize();
  loadProduct();


  const search = document.getElementById('find');
  const list = document.getElementById('sectors');
  const status = document.getElementById('result');
  const examples = Array.from(list.children);
  const industries = typeof dashIndustries === 'undefined' ? [] : dashIndustries;
  if (!industries.length) {
    search.placeholder = 'Search supplier categories';
    search.setAttribute('aria-label', search.placeholder);
  }
  function normalizeIndustry(text) {
    return text.toLowerCase().replace(/aluminium/g, 'aluminum').replace(/jewellery/g, 'jewelry')
      .replace(/mould/g, 'mold').replace(/\btyre/g, 'tire').replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  // Keep familiar trade names first. A search for a product should skip explicit exclusions.
  const categories = new Map(examples.map(item => [item.textContent, '']));
  for (const [code, title] of industries) categories.set(title, code);
  const directory = Array.from(categories, ([title, code]) => ({
    title, code, keywords: normalizeIndustry(title.replace(/\(except [^)]+\)/gi, ''))
  }));
  function filterSectors() {
    const query = search.value.trim();
    if (!query) {
      list.replaceChildren(...examples);
      status.textContent = 'Browse the list or search for your trade.';
    } else {
      const words = normalizeIndustry(query).split(' ').filter(Boolean);
      const results = directory.filter(({keywords, code}) =>
        words.length && words.every(word => keywords.includes(word) || code.startsWith(word)));
      list.replaceChildren(...results.map(({title}) => {
        const item = document.createElement('li');
        item.textContent = title;
        return item;
      }));
      status.textContent = results.length ? results.length + (results.length === 1 ? ' category found.' : ' categories found.') :
        'No exact match. Tell Dash what you supply on WhatsApp.';
    }
    list.scrollTop = 0;
  }
  search.addEventListener('input', filterSectors);
  filterSectors();

  const dialog = document.getElementById('connector-modal');
  const form = dialog.querySelector('form');
  const thanks = dialog.querySelector('.thanks');
  const error = form.querySelector('.error');
  const submit = form.querySelector('.submit');
  const trigger = document.querySelector('[data-open-connector]');
  const ENDPOINT = 'https://dash-divay-staging.fly.dev/public/connector-requests';
  let pending = null;

  function busy(value) {
    submit.disabled = value;
    submit.textContent = value ? 'Sending...' : 'Send request';
    form.setAttribute('aria-busy', String(value));
  }
  trigger.addEventListener('click', () => {
    dialog.showModal();
    form.elements.namedItem('name').focus();
  });
  dialog.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    pending?.abort();
    pending = null;
    form.reset();
    form.hidden = false;
    thanks.hidden = error.hidden = true;
    busy(false);
    trigger.focus({preventScroll:true});
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    const fields = new FormData(form);
    const body = {
      name: fields.get('name').trim(),
      work_email: fields.get('email').trim(),
      organization: fields.get('organization').trim()
    };
    error.hidden = true;
    busy(true);
    const controller = new AbortController();
    pending = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        signal: controller.signal, body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error('Request failed');
      if (controller !== pending) return;
      form.hidden = true;
      thanks.hidden = false;
      thanks.querySelector('button').focus();
    } catch {
      if (controller !== pending) return;
      error.textContent = 'Could not send your request. Please try again or email hello@getdashnow.com.';
      error.hidden = false;
    } finally {
      clearTimeout(timeout);
      if (controller === pending) {
        pending = null;
        busy(false);
      }
    }
  });
})();
