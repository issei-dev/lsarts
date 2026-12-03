// File: assets/js/app.js

const main = document.getElementById('main');

function el(tag, className = '', text = null) {
  const node = document.createElement(tag);

  if (className) {
    node.className = className;
  }

  if (text !== null && text !== undefined) {
    node.textContent = String(text);
  }

  return node;
}

function link(text, href, className = '') {
  const node = el('a', className, text);

  node.href = href;

  return node;
}

function safeUrl(value) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value, document.baseURI);

    if (!['https:', 'http:'].includes(url.protocol)) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function image(source, alt, fallback, landscape = false, eager = false) {
  const wrapper = el(
    'div',
    `media ${landscape ? 'ratio-landscape' : 'ratio-portrait'}`
  );

  const placeholder = el('div', 'media-placeholder', fallback);
  placeholder.setAttribute('aria-hidden', 'true');
  wrapper.append(placeholder);

  const url = safeUrl(source);

  if (!url) {
    wrapper.setAttribute('role', 'img');
    wrapper.setAttribute('aria-label', alt);
    return wrapper;
  }

  const img = document.createElement('img');

  img.alt = alt;
  img.width = landscape ? 1500 : 1200;
  img.height = landscape ? 1000 : 1800;
  img.decoding = 'async';
  img.loading = eager ? 'eager' : 'lazy';

  if (eager) {
    img.fetchPriority = 'high';
  }

  img.addEventListener('load', function () {
    wrapper.classList.add('loaded');
  });

  img.addEventListener('error', function () {
    img.remove();
    wrapper.classList.remove('loaded');
    wrapper.setAttribute('role', 'img');
    wrapper.setAttribute('aria-label', alt);
  }, { once: true });

  wrapper.append(img);
  img.src = url;

  return wrapper;
}

function heading(english, japanese, center = false) {
  const node = el('div', `section-head${center ? ' center' : ''}`);

  node.append(
    el('span', 'eyebrow', english),
    el('h2', 'section-title', japanese)
  );

  return node;
}

function section(english, japanese, alternate = false) {
  const outer = el('section', `section${alternate ? ' section-alt' : ''}`);
  const inner = el('div', 'container');

  if (english || japanese) {
    inner.append(heading(english, japanese));
  }

  outer.append(inner);

  return {
    outer,
    inner
  };
}

function pageHead(english, japanese) {
  const outer = el('div', 'page-head');
  const inner = el('div', 'container');

  inner.append(
    el('h1', 'page-title', english),
    el('p', 'page-subtitle', japanese)
  );

  outer.append(inner);

  return outer;
}

function paragraphs(items, className = 'prose') {
  const wrapper = el('div', className);

  items.forEach(function (text) {
    wrapper.append(el('p', '', text));
  });

  return wrapper;
}

function normalize(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, function (character) {
      return String.fromCharCode(character.charCodeAt(0) - 0x60);
    })
    .replace(/[\s・･\-‐‑–—_✦]/g, '');
}

function talentHref(talent) {
  return `talent.html?id=${encodeURIComponent(talent.id)}`;
}

function validateData(data) {
  const ids = new Set();
  const divisionIds = new Set(
    data.divisions.map(item => item.id)
  );

  data.talents.forEach(function (talent) {
    if (!talent.id || ids.has(talent.id)) {
      throw new Error(`人物IDの重複・未設定: ${talent.id}`);
    }

    if (!divisionIds.has(talent.division)) {
      throw new Error(`部門の設定を確認してください: ${talent.id}`);
    }

    if (!['active', 'archive', 'draft'].includes(talent.status)) {
      throw new Error(`公開状態を確認してください: ${talent.id}`);
    }

    if (!Array.isArray(talent.images.photos) ||
        talent.images.photos.length !== 3) {
      throw new Error(`追加写真は3枚指定してください: ${talent.id}`);
    }

    ids.add(talent.id);
  });

  const publicationIds = new Set();

  data.publications.forEach(function (publication) {
    if (!publication.id || publicationIds.has(publication.id)) {
      throw new Error(`出版物IDの重複・未設定: ${publication.id}`);
    }

    publication.talentIds.forEach(function (id) {
      if (!ids.has(id)) {
        throw new Error(`出版物の掲載者IDが見つかりません: ${id}`);
      }
    });

    publicationIds.add(publication.id);
  });
}

function renderChrome(page) {
  const navigation = [
    {
      page: 'company',
      title: 'Company',
      href: 'company.html'
    },
    {
      page: 'talents',
      title: 'Talents',
      href: 'talents.html'
    },
    {
      page: 'history',
      title: 'History',
      href: 'history.html'
    },
    {
      page: 'discography',
      title: 'Discography',
      href: 'discography.html'
    }
  ];

  const ul = el('ul', 'nav-list');

  navigation.forEach(function (item) {
    const li = el('li');
    const anchor = link(item.title, item.href);

    if (page === item.page) {
      anchor.setAttribute('aria-current', 'page');
    }

    li.append(anchor);
    ul.append(li);
  });

  document.getElementById('siteNav').replaceChildren(ul);

  const footer = document.getElementById('siteFooter');
  const container = el('div', 'container');
  const inner = el('div', 'footer-inner');
  const footerLinks = el('div', 'footer-links');

  const brand = link('LUMINOUS ARTS', 'index.html', 'brand');
  brand.append(el('span', '', 'EST. 1996 — TOKYO'));

  navigation.forEach(function (item) {
    footerLinks.append(link(item.title, item.href));
  });

  inner.append(brand, footerLinks);

  container.append(
    inner,
    el('p', 'copyright', '© 1996–2026 Luminous Arts Inc.')
  );

  footer.replaceChildren(container);
}

function talentCard(talent, divisions) {
  const division = divisions.find(item => item.id === talent.division);
  const card = link('', talentHref(talent), 'talent-card');
  const body = el('div', 'card-body');

  body.append(
    el(
      'p',
      'card-tag',
      `${division.name}${talent.group ? ` / ${talent.group}` : ''}`
    ),
    el('h3', 'card-name', talent.name),
    el('p', 'card-english', talent.nameEn)
  );

  card.append(
    image(
      talent.images.photos[0],
      talent.name,
      talent.initial
    ),
    body
  );

  return card;
}

function publicationCard(publication) {
  const url = safeUrl(publication.purchaseUrl);
  const card = el(url ? 'a' : 'div', 'publication-cover');

  if (url) {
    card.href = url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';

    card.setAttribute(
      'aria-label',
      `${publication.title}を購入する（新しいタブで開きます）`
    );
  } else {
    card.setAttribute('role', 'group');
    card.setAttribute(
      'aria-label',
      `${publication.title}。購入リンクは準備中です。`
    );
  }

  card.append(
    image(
      publication.cover,
      publication.title,
      publication.title
    )
  );

  return card;
}

function publicationGrid(items) {
  const grid = el('div', 'publication-grid');

  items.forEach(function (publication) {
    grid.append(publicationCard(publication));
  });

  return grid;
}

function renderHome(data) {
  const hero = el('section', 'container home-hero');
  const copy = el('div');
  const title = el('h1');

  title.append(
    document.createTextNode('輝く場所は、'),
    document.createElement('br'),
    document.createTextNode('ひとつじゃない。')
  );

  copy.append(
    el('span', 'eyebrow', 'YOUR NEXT CHAPTER'),
    title,
    paragraphs([
      data.company.subcopy,
      '表現者一人ひとりの選択と自立を支えるプロダクションです。'
    ]),
    link('私たちについて', 'company.html', 'text-link')
  );

  hero.append(
    copy,
    image(
      data.company.heroImage,
      '光の差し込む空間',
      'LUMINOUS ARTS',
      true,
      true
    )
  );

  main.append(hero);

  const introduction = section('OUR PURPOSE', 'ともに歩み、その先も。', true);
  const introGrid = el('div', 'intro-grid');
  const numbers = el('div', 'numbers');

  const active = data.talents.filter(item => item.status === 'active');
  const activeDivisions = new Set(active.map(item => item.division));

  const talentNumber = el('div', 'number', active.length);
  talentNumber.append(el('small', '', 'TALENTS'));

  const divisionNumber = el('div', 'number', activeDivisions.size);
  divisionNumber.append(el('small', '', 'DIVISIONS'));

  numbers.append(talentNumber, divisionNumber);

  const left = el('div');
  left.append(
    el('p', 'lead', '自分の未来を、自分で選べるように。'),
    numbers
  );

  introGrid.append(left, paragraphs(data.company.introduction));
  introduction.inner.append(introGrid);
  main.append(introduction.outer);

  const talentSection = section('OUR TALENTS', 'それぞれの光。');
  const grid = el('div', 'card-grid');

  const featuredIds = [
    'tsukishiro-rin',
    'nanase-kotone',
    'hojo-mari',
    'misono-hiyori'
  ];

  featuredIds.forEach(function (id) {
    const talent = active.find(item => item.id === id);

    if (talent) {
      grid.append(talentCard(talent, data.divisions));
    }
  });

  talentSection.inner.append(
    grid,
    link('所属タレント一覧', 'talents.html', 'text-link')
  );

  main.append(talentSection.outer);

  const publicationSection = section(
    'DISCOGRAPHY',
    'ページをめくる、その先へ。',
    true
  );

  publicationSection.inner.append(
    publicationGrid(data.sortedPublications.slice(0, 4)),
    link('雑誌・写真集一覧', 'discography.html', 'text-link')
  );

  main.append(publicationSection.outer);

  const historySection = section('SINCE 1996', '受け継ぐ想い。変えていくかたち。');

  historySection.inner.append(
    paragraphs([
      '1996年、舞台女優と声優のための小さな事務所から始まった私たちの歩み。',
      '30年の経験を土台に、所属という枠だけでは測れない、新しい支援のあり方へ。'
    ]),
    link('私たちの沿革', 'history.html', 'text-link')
  );

  main.append(historySection.outer);
}

function renderCompany(data) {
  main.append(pageHead('Company', '会社概要'));

  const philosophy = section('PHILOSOPHY', data.company.tagline);
  philosophy.inner.append(paragraphs(data.company.introduction));
  main.append(philosophy.outer);

  const message = section('MESSAGE', '代表メッセージ', true);

  message.inner.append(
    paragraphs(data.company.message),
    el('p', 'message-sign', '代表取締役社長　桐城 悠真')
  );

  main.append(message.outer);

  const policy = section('OUR COMMITMENT', '支援のあり方');
  const policies = el('div', 'policy-grid');

  data.company.policies.forEach(function (item, index) {
    const card = el('article', 'policy-card');

    card.append(
      el('div', 'policy-number', String(index + 1).padStart(2, '0')),
      el('h3', '', item.title),
      el('p', '', item.text)
    );

    policies.append(card);
  });

  policy.inner.append(policies);
  main.append(policy.outer);

  const companyData = section('COMPANY DATA', '会社情報', true);
  const table = el('table', 'company-table');
  const tbody = el('tbody');
  const active = data.talents.filter(item => item.status === 'active');

  const breakdown = data.divisions.map(function (division) {
    const count = active.filter(item => item.division === division.id).length;
    return `${division.name}${count}名`;
  }).join('／');

  const rows = [
    ['商号', data.company.name],
    ['英文社名', data.company.nameEn],
    ['設立', data.company.founded],
    ['創業者', data.company.founder],
    ['代表取締役', '桐城 悠真'],
    ['資本金', data.company.capital],
    ['従業員数', data.company.employees],
    ['所属者', `${active.length}名（${breakdown}）`],
    ['本社', data.company.address],
    ['事業内容', data.company.business.join('／')],
    ['出版レーベル', data.company.label],
    ['施設運用', '本社は賃借オフィス。レッスン・撮影・収録は外部施設を利用。']
  ];

  rows.forEach(function ([label, value]) {
    const row = el('tr');
    const th = el('th', '', label);
    th.scope = 'row';
    row.append(th, el('td', '', value));
    tbody.append(row);
  });

  table.append(tbody);
  companyData.inner.append(table);
  main.append(companyData.outer);

  const executives = section('LEADERSHIP', '経営体制');
  const grid = el('div', 'executive-grid');

  data.executives.forEach(function (executive) {
    const card = el('article');

    card.append(
      image(executive.image, executive.name, executive.initial),
      el(
        'p',
        'executive-role',
        `${executive.role}／${executive.responsibility}`
      ),
      el('h3', 'executive-name', executive.name),
      el('p', 'card-english', executive.nameEn),
      el('p', 'executive-bio', executive.biography)
    );

    const details = el('details', 'executive-details');
    const list = el('ul');

    executive.career.forEach(function (item) {
      list.append(el('li', '', item));
    });

    details.append(el('summary', '', '経歴を見る'), list);
    card.append(details);
    grid.append(card);
  });

  executives.inner.append(grid);
  main.append(executives.outer);
}

function renderTalents(data) {
  main.append(pageHead('Talents', '所属タレント'));

  const content = section('', '');
  const controls = el('div', 'filters');
  const buttons = el('div', 'filter-buttons');
  const input = el('input', 'search');
  const status = el('p', 'result-status');
  const grid = el('div', 'card-grid');
  const empty = el('p', 'empty', '該当するタレントが見つかりません。');

  input.type = 'search';
  input.placeholder = '名前・グループ名で検索';
  input.setAttribute('aria-label', '名前・グループ名で検索');

  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  grid.id = 'talentGrid';
  empty.hidden = true;

  const active = data.talents.filter(item => item.status === 'active');
  let currentDivision = 'all';

  const records = active.map(function (talent) {
    const card = talentCard(talent, data.divisions);
    grid.append(card);

    return {
      talent,
      card,
      search: normalize([
        talent.name,
        talent.nameEn,
        talent.group,
        ...(talent.aliases || [])
      ].filter(Boolean).join(' '))
    };
  });

  const definitions = [
    {
      id: 'all',
      name: 'すべて'
    },
    ...data.divisions
  ];

  const filterButtons = definitions.map(function (definition) {
    const count = definition.id === 'all'
      ? active.length
      : active.filter(item => item.division === definition.id).length;

    const button = el('button', 'filter-button', definition.name);
    button.type = 'button';
    button.dataset.division = definition.id;
    button.setAttribute('aria-pressed', String(definition.id === 'all'));
    button.setAttribute('aria-controls', 'talentGrid');
    button.append(el('span', '', count));
    buttons.append(button);

    return button;
  });

  function update() {
    const terms = input.value
      .normalize('NFKC')
      .trim()
      .split(/\s+/)
      .map(normalize)
      .filter(Boolean);

    let visible = 0;

    records.forEach(function (record) {
      const matchDivision =
        currentDivision === 'all' ||
        record.talent.division === currentDivision;

      const matchName = terms.every(term => record.search.includes(term));
      const show = matchDivision && matchName;

      record.card.hidden = !show;

      if (show) {
        visible += 1;
      }
    });

    status.textContent = `${active.length}名中 ${visible}名を表示`;
    empty.hidden = visible !== 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      currentDivision = button.dataset.division;

      filterButtons.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });

      update();
    });
  });

  input.addEventListener('input', update);
  input.addEventListener('search', update);
  window.addEventListener('pageshow', update);

  controls.append(buttons, input);
  content.inner.append(controls, status, grid, empty);
  main.append(content.outer);

  update();
}

function renderTalent(data) {
  const id = new URLSearchParams(window.location.search).get('id');

  const talent = data.talents.find(function (item) {
    return item.id === id && item.status !== 'draft';
  });

  if (!talent) {
    document.title = 'PROFILE NOT FOUND | Luminous Arts Inc.';
    main.append(pageHead('Profile not found', 'プロフィールが見つかりません'));

    const content = section('', '');
    content.inner.append(link('一覧へ戻る', 'talents.html', 'button'));
    main.append(content.outer);
    return;
  }

  const division = data.divisions.find(item => item.id === talent.division);
  const archived = talent.status === 'archive';

  document.title = `${talent.name} | Luminous Arts Inc.`;
  document.querySelector('meta[name="description"]').content =
    talent.introduction;

  const hero = el('section', 'container detail-hero');
  const copy = el('div');

  copy.append(
    el(
      'p',
      'eyebrow',
      `${archived ? 'ARCHIVE / ' : ''}${division.english}${talent.group ? ` / ${talent.group}` : ''}`
    ),
    el('h1', 'detail-name-en', talent.nameEn),
    el('p', 'detail-name', talent.name),
    el('p', 'detail-intro', talent.introduction)
  );

  if (archived) {
    copy.append(
      el('p', 'result-status', '過去の所属プロフィールです。')
    );
  }

  const table = el('table', 'profile-table');
  const body = el('tbody');

  const profileRows = [
    ['生年月日', talent.birthday],
    ['出身地', talent.birthplace],
    ['身長', talent.height],
    ['趣味', talent.interests],
    ['特技', talent.skills]
  ];

  profileRows.forEach(function ([label, value]) {
    if (!value) {
      return;
    }

    const row = el('tr');
    const th = el('th', '', label);
    th.scope = 'row';
    row.append(th, el('td', '', value));
    body.append(row);
  });

  table.append(body);
  copy.append(table);

  hero.append(
    image(
      talent.images.hero,
      `${talent.name} ヒーロー写真`,
      talent.initial,
      false,
      true
    ),
    copy
  );

  main.append(hero);

  if (talent.works && talent.works.length) {
    const works = section('WORKS', '出演履歴', true);
    const list = el('div', 'works-list');

    talent.works.forEach(function (work) {
      const row = el('div', 'work-row');

      row.append(
        el('div', 'work-year', work.year),
        el('div', 'work-category', work.category),
        el('div', 'work-title', work.title),
        el('div', 'work-role', work.role)
      );

      list.append(row);
    });

    works.inner.append(list);
    main.append(works.outer);
  }

  const gallery = section('PHOTOGRAPHS', 'フォトグラフ');
  const photos = el('div', 'gallery-grid');

  talent.images.photos.forEach(function (source, index) {
    photos.append(
      image(
        source,
        `${talent.name} 写真 ${index + 1}`,
        String(index + 1).padStart(2, '0')
      )
    );
  });

  gallery.inner.append(photos);
  main.append(gallery.outer);

  const related = data.publications.filter(function (publication) {
    return publication.talentIds.includes(talent.id);
  });

  if (related.length) {
    const publications = section(
      'PUBLICATIONS',
      '掲載雑誌・写真集',
      true
    );

    publications.inner.append(
      el(
        'p',
        'prose',
        `${talent.name}が掲載された雑誌・写真集をご覧いただけます。`
      ),
      link(
        'ディスコグラフィを見る',
        `discography.html?talent=${encodeURIComponent(talent.id)}`,
        'text-link'
      )
    );

    main.append(publications.outer);
  }

  const back = section('', '');
  back.inner.append(link('タレント一覧へ戻る', 'talents.html', 'button'));
  main.append(back.outer);
}

function renderHistory(data) {
  main.append(pageHead('History', '私たちの歩み'));

  const content = section('', '');

  data.historyEras.forEach(function (era) {
    const group = el('section', 'history-era');
    const timeline = el('div', 'timeline');

    group.append(el('h2', 'era-title', era.title));

    data.history
      .filter(item => item.era === era.id)
      .forEach(function (item) {
        const article = el('article', 'timeline-item');
        const date = el('time', 'timeline-date', item.date.replace('-', '.'));

        date.dateTime = item.date;

        article.append(
          date,
          el('h3', 'timeline-title', item.title),
          el('p', 'timeline-text', item.text)
        );

        if (item.tag) {
          article.append(el('span', 'timeline-tag', item.tag));
        }

        timeline.append(article);
      });

    group.append(timeline);
    content.inner.append(group);
  });

  main.append(content.outer);
}

function renderDiscography(data) {
  main.append(pageHead('Discography', '掲載雑誌・写真集'));

  const content = section('', '');
  const controls = el('div', 'filters');
  const label = el('label', 'sr-only', '掲載タレントで絞り込み');
  const select = el('select', 'select');
  const status = el('p', 'result-status');
  const grid = el('div', 'publication-grid');
  const empty = el('p', 'empty', '該当する出版物はありません。');

  select.id = 'publicationTalent';
  label.htmlFor = select.id;
  select.setAttribute('aria-controls', 'publicationGrid');

  grid.id = 'publicationGrid';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  empty.hidden = true;

  const all = el('option', '', 'すべてのタレント');
  all.value = '';
  select.append(all);

  data.talents
    .filter(item => item.status !== 'draft')
    .forEach(function (talent) {
      const option = el('option', '', talent.name);
      option.value = talent.id;
      select.append(option);
    });

  const initialId = new URLSearchParams(window.location.search).get('talent');

  if (Array.from(select.options).some(option => option.value === initialId)) {
    select.value = initialId;
  }

  function update() {
    const selected = select.value;

    const items = data.sortedPublications.filter(function (publication) {
      return !selected || publication.talentIds.includes(selected);
    });

    grid.replaceChildren();

    items.forEach(function (publication) {
      grid.append(publicationCard(publication));
    });

    status.textContent = `${items.length}件`;
    empty.hidden = items.length !== 0;
  }

  select.addEventListener('change', function () {
    const url = new URL(window.location.href);

    if (select.value) {
      url.searchParams.set('talent', select.value);
    } else {
      url.searchParams.delete('talent');
    }

    window.history.replaceState(null, '', url);
    update();
  });

  window.addEventListener('popstate', function () {
    const selected =
      new URLSearchParams(window.location.search).get('talent') || '';

    select.value = Array.from(select.options).some(function (option) {
      return option.value === selected;
    }) ? selected : '';

    update();
  });

  controls.append(label, select);
  content.inner.append(controls, status, grid, empty);
  main.append(content.outer);

  update();
}

async function initialize() {
  const page = document.body.dataset.page;
  renderChrome(page);

  try {
    const [
      companyData,
      talentData,
      historyData,
      publicationData
    ] = await Promise.all([
      import('./data/company.js'),
      import('./data/talents.js'),
      import('./data/history.js'),
      import('./data/publications.js')
    ]);

    const data = {
      ...companyData,
      ...talentData,
      ...historyData,
      ...publicationData
    };

    validateData(data);

    data.sortedPublications = [...data.publications].sort(function (a, b) {
      return b.date.localeCompare(a.date);
    });

    main.replaceChildren();

    const renderers = {
      home: renderHome,
      company: renderCompany,
      talents: renderTalents,
      talent: renderTalent,
      history: renderHistory,
      discography: renderDiscography
    };

    const render = renderers[page];

    if (!render) {
      throw new Error(`ページ設定が見つかりません: ${page}`);
    }

    render(data);
  } catch (error) {
    console.error('サイトの読み込みに失敗しました。', error);

    main.replaceChildren(
      el(
        'p',
        'loading',
        'ページを読み込めませんでした。ファイルの配置と通信状態をご確認ください。'
      )
    );
  }
}

initialize();