// 1000things.at Interactive App Logic

const rouletteData = {
  coffee: [
    {
      district: "Neubau, 7th District",
      title: "Café Burggasse 24: Vintage Fashion Meets Flat White Haven",
      desc: "A greenhouse-lit converted vintage store with an open fireplace, towering fiddle-leaf figs, and specialty cardamom buns baked fresh every morning.",
      tags: ["#SpecialtyCoffee", "#VintageFashion", "#FireplaceCozy"]
    },
    {
      district: "Alsergrund, 9th District",
      title: "Caffè Couture: Single-Origin Espresso in the Palais",
      desc: "Founded by an Austrian barista champion, offering rotating microlot pour-overs under Renaissance vaulted ceilings.",
      tags: ["#PourOver", "#BaristaChampion", "#HistoricVienna"]
    }
  ],
  hike: [
    {
      district: "Döbling, 19th District",
      title: "Stadtwanderweg 1: Through Grinzing Vineyards to Stefaniewarte",
      desc: "An 11-km scenic loop weaving past historic wine taverns, ascending through ancient beech forests to panoramic Danube panoramas.",
      tags: ["#VineyardHike", "#DanubeViews", "#HeurigerStop"]
    },
    {
      district: "Rax-Schneeberg Group, Lower Austria",
      title: "Ottohaus Alpine Ridge Trail (1,644m)",
      desc: "Just 1 hour south of Vienna via train, take the cable car to dramatic limestone cliffs and traditional Kaiserschmarrn.",
      tags: ["#AlpineRidge", "#MountainHut", "#HighAltitude"]
    }
  ],
  bar: [
    {
      district: "Innere Stadt, 1st District",
      title: "Tür 7: Bespoke Cocktails Behind an Unmarked Door",
      desc: "Ring the buzzer for a cozy living-room speakeasy with no menu. The bartender invents a custom drink tailored to your mood.",
      tags: ["#Speakeasy", "#CustomCocktails", "#SecretDoor"]
    },
    {
      district: "Neubau, 7th District",
      title: "Botanical Garden Bar: Rooftop Negronis Under Fig Trees",
      desc: "Hidden above an indie cinema, this oasis serves floral gin infusions with vintage jazz vinyl playing on turntable.",
      tags: ["#RooftopBar", "#VinylJazz", "#BotanicalGin"]
    }
  ],
  art: [
    {
      district: "Leopoldstadt, 2nd District",
      title: "T/abor: Independent Vinyl Listening Bar & Risograph Press",
      desc: "An intimate experimental warehouse space hosting indie artist exhibitions, natural Austrian ciders, and rare funk vinyl.",
      tags: ["#VinylListening", "#Risograph", "#IndieArt"]
    },
    {
      district: "MuseumsQuartier, 7th District",
      title: "Mumok Rooftop & Secret Sculptural Courtyards",
      desc: "Explore modern Pop Art and Viennese Actionism, then unwind in the iconic outdoor Enzis loungers with local spritzers.",
      tags: ["#ModernArt", "#MQEnzis", "#Exhibitions"]
    }
  ]
};

let savedBookmarks = JSON.parse(localStorage.getItem('toxa1000Bookmarks') || '[]');

function updateBookmarkCount() {
  const countEl = document.getElementById('bookmarkCount');
  if (countEl) countEl.textContent = savedBookmarks.length;
}

function toggleBookmark(title) {
  if (savedBookmarks.includes(title)) {
    savedBookmarks = savedBookmarks.filter(item => item !== title);
    alert(`Removed "${title}" from your bookmarks!`);
  } else {
    savedBookmarks.push(title);
    alert(`Saved "${title}" to your 1000things reading list!`);
  }
  localStorage.setItem('toxa1000Bookmarks', JSON.stringify(savedBookmarks));
  updateBookmarkCount();
  renderBookmarkList();
}

function renderBookmarkList() {
  const list = document.getElementById('bookmarkList');
  if (!list) return;
  if (savedBookmarks.length === 0) {
    list.innerHTML = `<li class="empty-state">No saved guides yet. Click 🔖 Save on any article!</li>`;
    return;
  }
  list.innerHTML = savedBookmarks.map((item, idx) => `
    <li>
      <span>${item}</span>
      <button onclick="toggleBookmark('${item}')" style="color: #e63946; font-size: 0.8rem;">Remove</button>
    </li>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  updateBookmarkCount();

  // Discovery Roulette
  let currentMood = 'coffee';
  let currentIndex = 0;

  const moodBtns = document.querySelectorAll('#moodButtons .mood-btn');
  const resDistrict = document.getElementById('resDistrict');
  const resTitle = document.getElementById('resTitle');
  const resDesc = document.getElementById('resDesc');
  const resTags = document.getElementById('resTags');
  const spinBtn = document.getElementById('spinAgainBtn');

  function updateRouletteCard() {
    const list = rouletteData[currentMood];
    const item = list[currentIndex % list.length];
    if (resDistrict) resDistrict.textContent = item.district;
    if (resTitle) resTitle.textContent = item.title;
    if (resDesc) resDesc.textContent = item.desc;
    if (resTags) {
      resTags.innerHTML = item.tags.map(t => `<span>${t}</span>`).join('');
    }
  }

  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMood = btn.getAttribute('data-mood');
      currentIndex = 0;
      updateRouletteCard();
    });
  });

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      currentIndex++;
      updateRouletteCard();
    });
  }

  // Guide Category Filter
  const pills = document.querySelectorAll('.guide-filter-pills .pill');
  const cards = document.querySelectorAll('.guide-card');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.getAttribute('data-filter');

      cards.forEach(card => {
        const cCat = card.getAttribute('data-cat');
        if (cat === 'all' || cCat === cat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Bookmark Modal
  const bookmarkModal = document.getElementById('bookmarkModal');
  const savedToggleBtn = document.getElementById('savedItemsToggleBtn');
  const closeBookmarkBtn = document.getElementById('closeBookmarkBtn');

  if (savedToggleBtn && bookmarkModal) {
    savedToggleBtn.addEventListener('click', () => {
      renderBookmarkList();
      bookmarkModal.classList.add('active');
    });
  }

  if (closeBookmarkBtn && bookmarkModal) {
    closeBookmarkBtn.addEventListener('click', () => {
      bookmarkModal.classList.remove('active');
    });
  }

  // Newsletter
  const magForm = document.getElementById('magNewsletterForm');
  const magFeedback = document.getElementById('magFeedback');
  if (magForm) {
    magForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('magEmail').value;
      magFeedback.innerHTML = `☕ Wunderbar! You're on the list. The first Morning Espresso issue arrives Thursday at <strong>${email}</strong>.`;
      magForm.reset();
    });
  }
});
