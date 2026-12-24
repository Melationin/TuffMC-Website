(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const pages = ['home','benchmarks'];
  let english = false;
  try { english = localStorage.getItem('tuffmc.lang') === 'en'; } catch {}
  const t = (zh,en) => english ? en : zh;
  const translated = all('[data-en]').map(el => [el,Array.from(el.childNodes)]);
  let activeCategory = 0;
  const categories = [
    ['红石与活塞','Redstone','R0 R1 R2 R3 R3s R4 R4s R6'],
    ['发射与投掷','Dispensers','D1 D1s D2 D2s D3 D3s D4 D4s D4c D4cs D5 D5s'],
    ['实体与乘载','Entities','E1 E2 E2T0 E2T4 E3'],
    ['物品收集','Collection','F1 F3 F4 F5 E5'],
    ['世吞','World eater','W1 W1-3k W1-A W1-B W1-C'],
    ['空载与漏斗','Idle & hoppers','idle E4']
  ];

  const engines = ['TUFF','Fabric + Lithium','Horizon'];
  const ms = value => value.toFixed(3);
  const mean = runs => runs.length === 1 ? runs[0] : (runs[3] + runs[4]) / 2;

  function measurements(key, runs) {
    const single = runs[0].length === 1;
    const headers = single ? ['MSPT'] : [
      ...[1,2,3,4,5].map(n => t('第 ' + n + ' 轮','Run ' + n)),
      t('后两轮均值','Mean 4–5')
    ];
    const rows = runs.map((values,i) => {
      const cells = single ? values : [...values,mean(values)];
      return '<tr><th scope="row">' + engines[i] + '</th>' +
        cells.map(v => '<td>' + ms(v) + '</td>').join('') + '</tr>';
    });
    return '<div class="measurements"><div class="scroll-table" tabindex="0" role="region" aria-label="' +
      key + ' MSPT"><table><thead><tr><th scope="col">' + t('服务端','Server') + '</th>' +
      headers.map(h => '<th scope="col">' + h + '</th>').join('') +
      '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div></div>';
  }

  function showSamples(index) {
    const opened = new Set(all('#chart details[open]').map(row => row.dataset.key));
    activeCategory = index;
    all('#categories button').forEach((button,i) => button.setAttribute('aria-pressed',String(index === i)));
    const keys = categories[index][2].split(' ');
    const eater = keys.includes('W1-3k');
    $('#chart').innerHTML = keys.map(key => {
      const [zh,en,ticks,...runs] = window.tickLab[key];
      const values = runs.map(mean);
      const max = Math.max(...values);
      const bars = values.map((value,i) =>
        '<span class="bar" aria-label="' + engines[i] + ' ' + ms(value) + ' ms">' +
        '<i style="--width:' + value/max + '"></i>' + ms(value) + '</span>').join('');
      return '<details data-key="' + key + '"' + (opened.has(key) ? ' open' : '') + '>' +
        '<summary class="sample"><span class="sample-title">' + t(zh,en) +
        '<small>' + key + ' · ' + ticks.toLocaleString('en-US') + t(' 刻',' ticks') +
        '</small></span><span class="bars">' + bars + '</span></summary>' +
        measurements(key,runs) + '</details>';
    }).join('');
    $('#collection-note').hidden = !keys.includes('F1');
    $('#segments').hidden = !eater;
    $('#rounds').hidden = eater;
    $('#hor-key').hidden = eater;
  }
  function benchmarks() {
    $('#categories').replaceChildren(...categories.map(([zh,en],i) => {
      const b = document.createElement('button');
      b.textContent = t(zh,en);
      b.onclick = () => showSamples(i);
      return b;
    }));
    showSamples(activeCategory);
  }

  function menu(open) {
    $('#menu').setAttribute('aria-expanded',String(open));
    $('#navigation').classList.toggle('open',open);
  }
  function packages(open) {
    $('#get').setAttribute('aria-expanded',String(open));
    $('#packages').hidden = !open;
  }
  $('#menu').onclick = () => menu(!$('#navigation').classList.contains('open'));
  $('#get').onclick = () => packages($('#packages').hidden);
  document.addEventListener('click',e => {
    if (!e.target.closest('#menu')) menu(false);
    if (!e.target.closest('#get')) packages(false);
  });
  document.addEventListener('keydown',e => {
    if (e.key !== 'Escape') return;
    if (!$('#packages').hidden) { packages(false); $('#get').focus(); }
    if ($('#navigation').classList.contains('open')) { menu(false); $('#menu').focus(); }
  });
  document.addEventListener('focusin',e => {
    if (!e.target.closest('.download')) packages(false);
    if (!e.target.closest('header')) menu(false);
  });

  let copyTimer;
  function resetCopy() {
    clearTimeout(copyTimer);
    $('#copy span').textContent = t('复制','Copy');
  }
  function platform(os) {
    resetCopy();
    all('[data-os]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.os === os)));
    $('#command').textContent = (os === 'win' ? '.\\tuff_cli.exe' : './tuff_cli') + ' --demo --ticks 8 --dump';
  }
  all('[data-os]').forEach(b => b.onclick = () => platform(b.dataset.os));
  platform(/Win/i.test(navigator.platform) ? 'win' : 'linux');
  $('#copy').onclick = async () => {
    resetCopy();
    try {
      await navigator.clipboard.writeText($('#command').textContent);
      $('#copy span').textContent = t('已复制','Copied');
    } catch {
      const range = new Range();
      range.selectNodeContents($('#command'));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      $('#copy span').textContent = t('已选中','Selected');
    }
    copyTimer = setTimeout(resetCopy,1900);
  };

  function route(scroll=true) {
    const hash = location.hash.slice(1);
    const page = hash === 'compare' ? 'benchmarks' : pages.includes(hash) ? hash : 'home';
    const title = {home:t('高性能 Minecraft 逻辑模拟器','High-performance Minecraft logic simulator'),
      benchmarks:t('性能基准','Benchmarks')};
    document.title = 'TUFF · ' + title[page];
    pages.forEach(id => { $('#'+id).hidden = id !== page; });
    all('nav a').forEach(a => {
      if (a.hash === (hash === 'start' ? '#start' : '#'+page)) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if (page === 'benchmarks') benchmarks();
    if (scroll) {
      if (hash === 'start') $('#start').scrollIntoView();
      else window.scrollTo({top:0,behavior:'instant'});
    }
  }
  function translate() {
    document.documentElement.lang = t('zh-CN','en');
    translated.forEach(([el,zh]) => {
      if (english) el.textContent = el.dataset.en;
      else el.replaceChildren(...zh.map(node => node.cloneNode(true)));
    });
    $('#language span').textContent = t('EN','中文');
    $('#language').setAttribute('aria-label',t('Switch to English','切换到中文'));
    $('#copy').setAttribute('aria-label',t('复制命令','Copy command'));
    $('#menu').setAttribute('aria-label',t('导航菜单','Menu'));
  }
  $('#language').onclick = () => {
    english = !english;
    try { localStorage.setItem('tuffmc.lang',t('zh','en')); } catch {}
    translate();
    route(false);
  };
  window.addEventListener('hashchange',() => route());
  translate();
  route();
})();
