const guides = [
  {
    id: 'chorsu', city: 'toshkent', cat: 'ovqat', img: 'chorsu-sopol.jpg',
    title: 'Chorsu bozori: nimani qaysi qatordan olish kerak',
    text: 'Quruq meva — gumbaz yonidagi qatorlarda, sopol idishlar — chiqish tomonda. Narxni soʻrab, keyin ikki-uch joyni solishtiring.',
    author: 'Nodira Usmonova', min: 8
  },
  {
    id: 'osh', city: 'toshkent', cat: 'ovqat', img: 'osh-qozon.jpg',
    title: 'Osh soat nechagacha bor? Toshkentdagi beshta qozon',
    text: 'Katta oshxonalarda osh tushgacha tugab qoladi. Soat 12 dan oldin boring, juma kuni esa navbat ikki barobar uzun boʻladi.',
    author: 'Bekzod Rahimov', min: 6
  },
  {
    id: 'chimyon', city: 'toshkent', cat: 'tabiat', img: 'chimyon.jpg',
    title: 'Chimyonga bir kunlik safar: qayerdan yoʻlga chiqish kerak',
    text: 'Toshkentdan mashinada 1,5–2 soat. Katta Chimyon choʻqqisiga chiqish tayyorgarlik talab qiladi, boshlovchilar uchun Beldersoy yaxshiroq.',
    author: 'Sherzod Aliyev', min: 7
  },
  {
    id: 'sharshara', city: 'toshkent', cat: 'tabiat', img: 'qora-sharshara.jpg',
    title: 'Qora sharshara: bahorda borgan maʼqul',
    text: 'Qor erigan paytda suv koʻp boʻladi, avgustga kelib sharshara ingichka boʻlib qoladi. Yoʻl toshloq — krossovka emas, botinka kiying.',
    author: 'Sherzod Aliyev', min: 4
  },
  {
    id: 'chorvoq', city: 'toshkent', cat: 'tabiat', img: 'chorvoq.jpg',
    title: 'Chorvoq: dam olish maskanisiz qanday dam olish mumkin',
    text: 'Yozda sohilga yaqin joylar band boʻladi. Bir kun qolish uchun chodir olib, Yusufxona tomondagi qirgʻoqlarga boring.',
    author: 'Malika Yoqubova', min: 5
  },
  {
    id: 'registon', city: 'samarqand', cat: 'tarix', img: 'registon.jpg',
    title: 'Registonni qachon koʻrish kerak: ertalab, kechqurun va kechasi',
    text: 'Ulugʻbek madrasasi XV asrda, Sherdor va Tillakori XVII asrda qurilgan. Ertalab soat 9 gacha odam kam, kechqurun chiroqlar yoqiladi.',
    author: 'Nodira Usmonova', min: 9
  },
  {
    id: 'kalon', city: 'buxoro', cat: 'tarix', img: 'kalon.jpg',
    title: 'Buxoroda bir kun: Kalon minorasidan Labi Hovuzgacha',
    text: 'Minora 1127-yilda qurilgan, balandligi 46 metrga yaqin. Undan Labi Hovuzgacha piyoda 15 daqiqa — yoʻl-yoʻlakay toqilar ostidan oʻtasiz.',
    author: 'Bekzod Rahimov', min: 7
  },
  {
    id: 'xiva', city: 'xiva', cat: 'tarix', img: 'xiva.jpg',
    title: 'Ichan qalʼa ichida qayerga chiqib, qayerdan qarash kerak',
    text: 'Yagona chipta bilan koʻp muzeylarga kirasiz. Kun botishini Kuhna Ark devoridan tomosha qilish odat boʻlib qolgan.',
    author: 'Malika Yoqubova', min: 6
  }
];

const picks = {
  osh: [
    {
      img: 'osh-qozon.jpg', place: 'Toshkent · Teleminora yonida',
      title: 'Katta qozonda pishgan osh',
      desc: 'Tushlikka katta oshxonalardan biriga boring: qozonlar bir necha xil boʻladi, toʻyoshi ham, choyxona oshi ham.',
      tip: 'Soat 12 gacha boring — keyin eng mazali qismi tugab qoladi.'
    },
    {
      img: 'chorsu.jpg', place: 'Toshkent · Chorsu',
      title: 'Bozorda nonushta',
      desc: 'Tandirdan endi uzilgan non, qaymoq va asal. Bozorning ichida choy beradigan kichik joylar bor.',
      tip: 'Patir nonni ertalab oling, tushga yaqin qolmaydi.'
    }
  ],
  tog: [
    {
      img: 'chimyon.jpg', place: 'Toshkent viloyati · Chimyon',
      title: 'Beldersoyga sayr',
      desc: 'Shahardan 1,5–2 soatlik yoʻl. Kanatli yoʻl bilan tepaga chiqib, pastga piyoda tushish mumkin.',
      tip: 'Togʻda shahardan 8–10 daraja sovuqroq — qalinroq kiyim oling.'
    },
    {
      img: 'chorvoq.jpg', place: 'Toshkent viloyati · Chorvoq',
      title: 'Suv boʻyida bir kun',
      desc: 'Chorvoq suv omboriga yetib borib, qirgʻoq boʻylab yuring. Bahor va kuzda odam kam boʻladi.',
      tip: 'Qishda yoʻlda muz boʻlishi mumkin — ob-havoni tekshirib chiqing.'
    }
  ],
  tarix: [
    {
      img: 'registon.jpg', place: 'Samarqand · Registon',
      title: 'Uchta madrasa, bitta maydon',
      desc: 'Afrosiyob poyezdida erta tongda chiqsangiz, tushgacha Registon va Shohi Zindani koʻrib ulgurasiz.',
      tip: 'Kechki chiroqlarni koʻrish uchun qaytish chiptasini kechroqqa oling.'
    },
    {
      img: 'kalon.jpg', place: 'Buxoro · Poi Kalon',
      title: 'Kalon minorasi',
      desc: 'Buxoroning eng baland inshooti. Atrofidagi masjid va madrasa bilan birga bitta majmua.',
      tip: 'Quyosh botishidan bir soat oldin boring — gʻisht oltin rangga kiradi.'
    }
  ],
  shahar: [
    {
      img: 'metro.jpg', place: 'Toshkent · Metro',
      title: 'Metroda sayr',
      desc: 'Eski bekatlarning har biri alohida bezatilgan. Bitta chipta bilan istagancha bekatda tushib, qayta chiqmasdan yurishingiz mumkin.',
      tip: 'Soat 8–9 va 18–19 orasida juda gavjum boʻladi.'
    },
    {
      img: 'hazrati-xizr.jpg', place: 'Toshkent · Eski shahar',
      title: 'Hazrati Xizrdan Chorsugacha piyoda',
      desc: 'Masjid tepalikda turadi, u yerdan Chorsu tomonga 20 daqiqada tushasiz. Yoʻlda eski mahallalar koʻchalari bor.',
      tip: 'Masjidga kirganda ayollar roʻmol oʻrashi kerak.'
    }
  ]
};

const weather = [
  ['Toshkent', 4], ['Samarqand', 6], ['Buxoro', 7], ['Xiva', 2]
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

let saved = [];
try { saved = JSON.parse(localStorage.getItem('mingjoy-saved')) || []; } catch { saved = []; }

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

function guideById(id) { return guides.find((g) => g.id === id); }

function syncSaveButtons() {
  $$('[data-save]').forEach((b) => {
    const on = saved.includes(b.dataset.save);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = `<i class="fa-${on ? 'solid' : 'regular'} fa-bookmark"></i> ${on ? 'Saqlangan' : 'Saqlash'}`;
  });
  $('#savedCount').textContent = saved.length;
}

function toggleSave(id) {
  const g = guideById(id);
  if (saved.includes(id)) {
    saved = saved.filter((x) => x !== id);
    toast('Saqlanganlardan olib tashlandi');
  } else {
    saved.push(id);
    toast(`«${g.title}» saqlandi`);
  }
  localStorage.setItem('mingjoy-saved', JSON.stringify(saved));
  syncSaveButtons();
  renderSaved();
}

function renderSaved() {
  const list = $('#savedList');
  if (!saved.length) {
    list.innerHTML = '<li class="empty">Hali hech narsa saqlanmagan. Maqola ostidagi <i class="fa-regular fa-bookmark"></i> belgisini bosing.</li>';
    return;
  }
  list.innerHTML = saved.map((id) => {
    const g = guideById(id);
    return `<li>
      <img src="img/${g.img}" alt="">
      <div><p>${g.title}</p><small>${g.author} · ${g.min} daqiqa</small></div>
      <button class="icon-btn" data-remove="${id}" aria-label="Olib tashlash"><i class="fa-solid fa-trash-can"></i></button>
    </li>`;
  }).join('');
}

const cityNames = { toshkent: 'Toshkent', samarqand: 'Samarqand', buxoro: 'Buxoro', xiva: 'Xiva' };
let cat = 'all';
let city = 'all';

function renderGuides() {
  const list = guides.filter((g) => (cat === 'all' || g.cat === cat) && (city === 'all' || g.city === city));
  const note = $('#filterNote');
  note.hidden = city === 'all';
  note.innerHTML = city === 'all' ? '' :
    `${cityNames[city]} boʻyicha koʻrsatilmoqda. <button id="clearCity">Hammasini koʻrsatish</button>`;

  $('#guides').innerHTML = list.length ? list.map((g) => `
    <article class="guide">
      <img src="img/${g.img}" alt="" loading="lazy" width="960" height="640">
      <p class="kicker">${cityNames[g.city]}</p>
      <h3>${g.title}</h3>
      <p class="guide-text">${g.text}</p>
      <div class="byline">
        <span>${g.author}</span>
        <span>${g.min} daqiqa</span>
        <button class="save" data-save="${g.id}"></button>
      </div>
    </article>`).join('')
    : '<p class="muted">Bu tanlov boʻyicha hozircha maqola yoʻq.</p>';
  syncSaveButtons();
}

function setCity(value) {
  city = value;
  $('#citySelect').value = value;
  renderGuides();
}

let mood = 'osh';
let pickIndex = 0;
function renderPick() {
  const p = picks[mood][pickIndex % picks[mood].length];
  const box = $('#pick');
  box.classList.add('fade');
  setTimeout(() => {
    $('#pickImg').src = `img/${p.img}`;
    $('#pickImg').alt = p.title;
    $('#pickPlace').textContent = p.place;
    $('#pickTitle').textContent = p.title;
    $('#pickDesc').textContent = p.desc;
    $('#pickTip').textContent = p.tip;
    box.classList.remove('fade');
  }, 150);
}

document.addEventListener('DOMContentLoaded', () => {
  const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
  const days = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
  const d = new Date();
  $('#today').textContent = `${d.getDate()}-${months[d.getMonth()]}, ${days[d.getDay()]}`;
  $('#weather').innerHTML = weather.map(([c, t]) => `<span>${c} ${t > 0 ? '+' : ''}${t}°</span>`).join('');

  renderGuides();
  renderSaved();
  renderPick();

  document.addEventListener('click', (e) => {
    const save = e.target.closest('[data-save]');
    if (save) { toggleSave(save.dataset.save); return; }

    const rm = e.target.closest('[data-remove]');
    if (rm) { toggleSave(rm.dataset.remove); return; }

    const cityBtn = e.target.closest('[data-city]');
    if (cityBtn) {
      setCity(cityBtn.dataset.city);
      $('#qollanmalar').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (e.target.id === 'clearCity') setCity('all');
  });

  $('#citySelect').addEventListener('change', (e) => setCity(e.target.value));

  $('#pills').addEventListener('click', (e) => {
    const p = e.target.closest('.pill');
    if (!p) return;
    $$('.pill').forEach((x) => x.classList.remove('active'));
    p.classList.add('active');
    cat = p.dataset.cat;
    renderGuides();
  });

  $('#moods').addEventListener('click', (e) => {
    const m = e.target.closest('.mood');
    if (!m) return;
    $$('.mood').forEach((x) => x.classList.remove('active'));
    m.classList.add('active');
    mood = m.dataset.mood;
    pickIndex = 0;
    renderPick();
  });
  $('#pickNext').addEventListener('click', () => { pickIndex++; renderPick(); });

  const modal = $('#savedModal');
  const openModal = (open) => {
    modal.classList.toggle('open', open);
    modal.setAttribute('aria-hidden', String(!open));
  };
  $('#savedOpen').addEventListener('click', () => openModal(true));
  $('#savedClose').addEventListener('click', () => openModal(false));
  modal.addEventListener('click', (e) => { if (e.target === modal) openModal(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openModal(false); });

  const menuBtn = $('#menuBtn');
  const setMenu = (open) => {
    $('#nav').classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.innerHTML = `<i class="fa-solid fa-${open ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  $('#creditsOpen').addEventListener('click', (e) => {
    e.preventDefault();
    $('#credits').hidden = !$('#credits').hidden;
  });

  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsEmail').value.trim();
    const msg = $('#newsMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      msg.textContent = 'Elektron pochta manzili notoʻgʻri. Masalan: ism@gmail.com';
      msg.className = 'form-msg error';
      return;
    }
    msg.textContent = 'Rahmat! Birinchi xat payshanba kuni keladi.';
    msg.className = 'form-msg ok';
    e.target.reset();
  });
});
