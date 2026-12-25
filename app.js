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
    ['世吞','World eater','W1-3k W1-A W1-B W1-C','world-eater'],
    ['六层猪人塔','Piglin farm','F8','pig-farm'],
    ['空载与漏斗','Idle & hoppers','idle E4 E4c']
  ];

  const engines = ['TUFF','Fabric + Lithium','Horizon'];
  const ms = value => value.toFixed(3);
  const mean = runs => runs.length === 1 ? runs[0] : (runs[3] + runs[4]) / 2;

  function checkTable(key) {
    const start = ['W1-A','W1-B','W1-C'].indexOf(key) * 1000;
    const rows = window.eaterChecks.filter(([tick]) => tick >= start && tick <= start + 1000);
    const labels = [t('刻数','Tick'), t('已点燃 TNT','Primed TNT'), t('矿车','Minecarts'), t('实体总数','Entities')];
    return '<div class="measurements"><p class="hint">' +
      t('三端在以下检查点的数量一致。TNT 为当时仍存在的实体数。','All three servers matched at these checkpoints. TNT counts refer to live entities.') +
      '</p><div class="scroll-table" tabindex="0" role="region" aria-label="' + key + '">' +
      '<table><thead><tr>' + labels.map(h => '<th scope="col">' + h + '</th>').join('') +
      '</tr></thead><tbody>' + rows.map(([tick,...counts]) => '<tr><th scope="row">' + tick +
      '</th>' + counts.map(n => '<td>' + n + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div></div>';
  }

  function measurements(key, runs) {
    const single = key === 'W1-3k';
    if (!single && key.startsWith('W1-')) return checkTable(key);
    const headers = single ? ['0–1,000','1,000–2,000','2,000–3,000',t('全程均值','Overall')] : [
      ...[1,2,3,4,5].map(n => t('第 ' + n + ' 轮','Run ' + n)),
      t('后两轮均值','Mean 4–5')
    ];
    const matrix = runs.map((values,i) => single
        ? [...['W1-A','W1-B','W1-C'].map(k => window.tickLab[k][3+i][0]),values[0]]
        : [...values,mean(values)]);
    const rows = matrix.map((cells,i) => {
      return '<tr><th scope="row">' + engines[i] + '</th>' +
        cells.map(v => '<td>' + ms(v) + '</td>').join('') + '</tr>';
    });
    const compactHeaders = [t(single ? '刻数' : '轮次', single ? 'Ticks' : 'Run'),'TUFF',t('Fabric + 锂','Fabric + Li'),'Horizon'];
    const compactRows = headers.map((label,i) => {
      const cells = matrix.map(row => '<td>' + ms(row[i]) + '</td>');
      return '<tr><th scope="row">' + label + '</th>' + cells.join('') + '</tr>';
    });
    const compact = '<div class="scroll-table compact"><table><thead><tr>' +
      compactHeaders.map(h => '<th scope="col">' + h + '</th>').join('') +
      '</tr></thead><tbody>' + compactRows.join('') + '</tbody></table></div>';
    return '<div class="measurements">' + compact + '<div class="scroll-table wide" tabindex="0" role="region" aria-label="' +
      key + ' MSPT"><table><thead><tr><th scope="col">' + t('服务端','Server') + '</th>' +
      headers.map(h => '<th scope="col">' + h + '</th>').join('') +
      '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div></div>';
  }

  function showFarm() {
    const rows = window.pigFarm;
    const max = Math.max(...rows.map(row => row.mspt));
    $('#farm-bars').innerHTML = rows.map(row =>
      '<div class="farm-row"><strong>' + row.name + '<small>' + row.version + ' · ' + row.build +
      '</small></strong><span><i style="width:' + (100 * row.mspt / max) + '%;background:' +
      row.color + '"></i></span><b>' + row.mspt.toFixed(2) + ' ms</b></div>').join('');
    const headings = [t('服务端','Server'),'1–120','121–240','241–360','361–480','481–600'];
    $('#farm-table').innerHTML = '<table><thead><tr>' +
      headings.map(label => '<th scope="col">' + label + '</th>').join('') +
      '</tr></thead><tbody>' + rows.map(row => '<tr><th scope="row">' + row.name + '</th>' +
        row.segments.map(value => '<td>' + value.toFixed(2) + '</td>').join('') +
        '</tr>').join('') + '</tbody></table>';
  }

  function showSamples(index) {
    const opened = new Set(all('#chart details[open]').map(row => row.dataset.key));
    activeCategory = index;
    all('#categories button').forEach((button,i) => button.setAttribute('aria-pressed',String(index === i)));
    const farm = categories[index][2] === 'F8';
    $('#farm').hidden = !farm;
    $('#standard').hidden = farm;
    if (farm) return showFarm();
    const keys = categories[index][2].split(' ');
    const eater = keys.includes('W1-3k');
    const commonMax = eater ? Math.max(...keys.flatMap(k => window.tickLab[k].slice(3).map(mean))) : null;
    $('#chart').innerHTML = keys.map(key => {
      const [zh,en,ticks,...runs] = window.tickLab[key];
      const values = runs.map(mean);
      const max = commonMax ?? Math.max(...values);
      const bars = values.map((value,i) =>
        '<span class="bar" aria-label="' + engines[i] + ' ' + ms(value) + ' ms">' +
        '<i style="--width:' + value/max + '"></i>' + ms(value) + '</span>').join('');
      return '<details data-key="' + key + '"' + (opened.has(key) ? ' open' : '') + '>' +
        '<summary class="sample"><span class="sample-title">' + t(zh,en) +
        '<small>' + key + ' · ' + ticks.toLocaleString('en-US') + t(' 刻',' ticks') +
        '</small></span><span class="bars">' + bars + '</span></summary>' +
        measurements(key,runs) + '</details>';
    }).join('');
    $('#parked-note').hidden = !keys.includes('E4c');
    $('#collection-note').hidden = !keys.includes('F1');
    $('#segments').hidden = !eater;
    $('#rounds').hidden = eater;
    $('#eater-download').hidden = !eater;
  }
  function benchmarks() {
    $('#categories').replaceChildren(...categories.map(([zh,en],i) => {
      const b = document.createElement('button');
      b.textContent = t(zh,en);
      b.onclick = () => {
        showSamples(i);
        const hash = '#' + (categories[i][3] || 'benchmarks');
        if (location.hash !== hash) history.replaceState(null,'',hash);
      };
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
    const scenario = categories.findIndex(category => category[3] === hash);
    if (scenario >= 0) activeCategory = scenario;
    else if (categories[activeCategory][3]) activeCategory = 0;
    const page = hash === 'compare' || scenario >= 0 ? 'benchmarks' : pages.includes(hash) ? hash : 'home';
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
