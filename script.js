const ROSTER_MEMBERS = [
  {
    id: "FD-01",
    ign: "Jagung Semrawut.",
    fullName: "Ahza Afdillah",
    nickname: "Ahza/Pace",
    role: "Jungler • Main Lineup",
    badge: "MAIN LINEUP",
    group: "main",
    isLeader: false,
    photo: "assets/players/Ahza.jpg",
    birth: "***",
    city: "Kendari ",
    education: "S1 Manajemen",
    hobby: "Dumbscrooling, gaming",
    heroes: "Fredrinn, Alpha",
    motto: "Ya ya ya setuju",
    handle: "@fd.Pace"
  },
  {
    id: "FD-02",
    ign: "Ryuna'",
    fullName: "M. Hapriansyah Pratama",
    nickname: "Rian",
    role: "Roam • Main Lineup",
    badge: "PEMIMPIN TIM",
    group: "main",
    isLeader: true,
    photo: "assets/players/Riyan.jpg",
    birth: "***",
    city: "Mataram",
    education: "s1 Manajemen",
    hobby: "Nonton, gaming, streaming",
    heroes: "Hylos, Kaja, Badang",
    motto: "Kontrol objektif adalah kunci tempo permainan",
    handle: "@fd.Rian"
  },
  {
    id: "FD-03",
    ign: "MyBini Teksip",
    fullName: "Khalil Apriansyah",
    nickname: "Halel",
    role: "All Rounder • Main Lineup • Analyst",
    badge: "MAIN LINEUP/ANALYST",
    group: "main",
    isLeader: false,
    photo: "assets/players/Khalil.jpg",
    birth: "***",
    city: "Sumbawa",
    education: "S1 Teknik Sipil",
    hobby: "Olahraga, belajar, sibuk",
    heroes: "Fanny, Joy, Granger",
    motto: "Ga lepas dari my bini teksip",
    handle: "@fd.Halel"
  },
  {
    id: "FD-04",
    ign: "Vysoko",
    fullName: "M. Rafif Farras K",
    nickname: "Rapi",
    role: "EXP Laner • All Rounder • Main Lineup",
    badge: "MAIN LINEUP",
    group: "main",
    isLeader: false,
    photo: "assets/players/Rafif.jpg",
    birth: "***",
    city: "Bima",
    education: "S1 Manajemen",
    hobby: "Tidur, olahraga",
    heroes: "Arlott, Obsidia, Paquito",
    motto: "Maju Ahza, maju!",
    handle: "@fd.Rafif"
  },
  {
    id: "FD-05",
    ign: "Kiaseyo",
    fullName: "Ilham Muttaqin",
    nickname: "Ham",
    role: "Mid Laner • Main Lineup",
    badge: "MAIN LINEUP",
    group: "main",
    isLeader: false,
    photo: "assets/players/Ilham.jpg",
    birth: "***",
    city: "Mataram",
    education: "S1 Farmasi",
    hobby: "Belajar",
    heroes: "Kagura",
    motto: "Aku punya ide!",
    handle: "@fd.Ilham"
  },
  {
    id: "FD-06",
    ign: "Chrysalis",
    fullName: "Zulkarnain",
    nickname: "Zul",
    role: "MID Laner • Roam",
    badge: "CADANGAN",
    group: "sub",
    isLeader: false,
    photo: "assets/players/Zul.jpg",
    birth: "***",
    city: "Sumbawa",
    education: "S1 Teknik Informatika",
    hobby: "Menulis, berpikir",
    heroes: "Zetian, Vexana, Eudora",
    motto: "Kalo aku gapapa, kamu gapapa",
    handle: "@fd.zul"
  },
  {
    id: "FD-07",
    ign: "Geizz",
    fullName: "M. Ghiyats Tsakif",
    nickname: "Yats",
    role: "Mid Laner",
    badge: "CADANGAN",
    group: "sub",
    isLeader: false,
    photo: "assets/players/Ghiyats.jpg",
    birth: "***",
    city: "Mataram",
    education: "S1 Peternakan",
    hobby: "Olahraga, healing",
    heroes: "Kimmy",
    motto: "Hidup itu",
    handle: "@fd.Yatss"
  },
  {
    id: "FD-08",
    ign: "Deankt",
    fullName: "Danuar Islam",
    nickname: "Danu",
    role: "EXP • MID Laner",
    badge: "CADANGAN",
    group: "sub",
    isLeader: false,
    photo: "assets/players/Danu.jpg",
    birth: "***",
    city: "Mataram",
    education: "S1 Teknik Informatika",
    hobby: "Healing",
    heroes: "Lapu lapu",
    motto: "Itu dia",
    handle: "@fd.Danu"
  },
  {
    id: "FD-09",
    ign: "JunS.",
    fullName: "Kadek Arjun Demastita",
    nickname: "Arjun",
    role: "All Rounder • Main LineUp",
    badge: "MAIN LINEUP",
    group: "main",
    isLeader: false,
    photo: "assets/players/Arjun.jpg",
    birth: "***",
    city: "Bali",
    education: "S1 Teknik Komputer",
    hobby: "Olahraga",
    heroes: "Lesley, Clint",
    motto: "Posisi tepat menentukan siapa yang bertahan terakhir.",
    handle: "@fd.Arjun"
  },
  {
    id: "FD-10",
    ign: "Habibi",
    fullName: "A. Nur Habibi",
    nickname: "Habibi",
    role: "EXP • Roam",
    badge: "CADANGAN",
    group: "sub",
    isLeader: false,
    photo: "assets/players/Habibi.jpg",
    birth: "***",
    city: "Jawa",
    education: "Mahasiswa UNRAM",
    hobby: "Belajar, olahraga",
    heroes: "Lapu lapu, zilong",
    motto: "Tekan sisi peta dan ciptakan ruang untuk tim.",
    handle: "@fd.Habibi"
  },
  {
    id: "FD-11",
    ign: "EllieFin.co",
    fullName: "M. Dhaffin A.",
    nickname: "Fin",
    role: "All Rounder • Main LineUp",
    badge: "MAIN LINEUP",
    group: "main",
    isLeader: false,
    photo: "assets/players/Dhafin.jpg",
    birth: "***",
    city: "Sumbawa",
    education: "S1 Akutansi",
    hobby: "Gaming",
    heroes: "Benedetta, Soyou, Claude",
    motto: "Data dan draft yang matang memenangkan separuh pertandingan.",
    handle: "@fd.Dhaffin"
  }
];

const MATCH_HISTORY = [
  {
    id: "M-08",
    tournament: "MPL Challenger League S14 • Playoffs",
    date: "04 Des 2026",
    opponent: "ONIC Prodigy",
    opponentTag: "ONC",
    scoreFd: 2,
    scoreOpp: 1,
    result: "WIN",
    format: "BO3",
    mvp: "FD REXUS (Tigreal)",
    duration: "18m 42s (Game 3)",
    notes: "Comeback di Game 3 lewat inisiasi 4-man Implosion di area Lord pit pada menit ke-17."
  },
  {
    id: "M-07",
    tournament: "MPL Challenger League S14 • Week 6",
    date: "29 Nov 2026",
    opponent: "EVOS Icon",
    opponentTag: "EVS",
    scoreFd: 2,
    scoreOpp: 0,
    result: "WIN",
    format: "BO3",
    mvp: "FD KAIZEN (Ling)",
    duration: "14m 18s (Game 2)",
    notes: "Dominasi penuh jalur jungle dan turtle control 100% sepanjang dua game."
  },
  {
    id: "M-06",
    tournament: "MPL Challenger League S14 • Week 5",
    date: "22 Nov 2026",
    opponent: "RRQ Sena",
    opponentTag: "RRQ",
    scoreFd: 1,
    scoreOpp: 2,
    result: "LOSE",
    format: "BO3",
    mvp: "RRQ SkylarJr",
    notes: "Pertarungan sengit hingga late game 24 menit; kalah objektif Lord terakhir di Game 3.",
    duration: "24m 05s (Game 3)"
  },
  {
    id: "M-05",
    tournament: "MPL Challenger League S14 • Week 4",
    date: "15 Nov 2026",
    opponent: "Bigetron Beta",
    opponentTag: "BTR",
    scoreFd: 2,
    scoreOpp: 0,
    result: "WIN",
    format: "BO3",
    mvp: "FD KAIRO (Claude)",
    duration: "16m 11s (Game 2)",
    notes: "Eksekusi split push bersih dan wipeout di base turret pada menit ke-16."
  },
  {
    id: "M-04",
    tournament: "MPL Challenger League S14 • Week 3",
    date: "08 Nov 2026",
    opponent: "Alter Ego X",
    opponentTag: "AEX",
    scoreFd: 2,
    scoreOpp: 1,
    result: "WIN",
    format: "BO3",
    mvp: "FD VEXOR (Valentina)",
    duration: "20m 33s (Game 3)",
    notes: "Kombo burst magic dan zoning rapi membuat lawan kesulitan menyentuh high ground."
  },
  {
    id: "M-03",
    tournament: "MPL Challenger League S14 • Week 2",
    date: "01 Nov 2026",
    opponent: "Geek Fam ID Jr",
    opponentTag: "GEEK",
    scoreFd: 2,
    scoreOpp: 0,
    result: "WIN",
    format: "BO3",
    mvp: "FD DRAVENX (Arlott)",
    duration: "15m 27s (Game 2)",
    notes: "Snowball sejak menit ke-3 lewat rotasi agresif EXP dan Roamer."
  },
  {
    id: "M-02",
    tournament: "MPL Challenger League S14 • Week 1",
    date: "25 Okt 2026",
    opponent: "Dewa United Academy",
    opponentTag: "DEWA",
    scoreFd: 1,
    scoreOpp: 2,
    result: "LOSE",
    format: "BO3",
    mvp: "DEWA Watt",
    duration: "21m 49s (Game 3)",
    notes: "Game pembuka musim yang ketat; evaluasi draft fase ban-pick menghasilkan 4 kemenangan beruntun setelahnya."
  },
  {
    id: "M-01",
    tournament: "Pra-Musim Nusantara Cup 2026 • Final",
    date: "18 Okt 2026",
    opponent: "Rebellion Blitz",
    opponentTag: "RBL",
    scoreFd: 3,
    scoreOpp: 1,
    result: "WIN",
    format: "BO5",
    mvp: "FD REXUS (Khufra)",
    duration: "19m 14s (Game 4)",
    notes: "Gelar juara pra-musim pertama untuk FD-Esports sebelum memasuki musim resmi."
  }
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const hero = document.getElementById("home");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = Array.from(document.querySelectorAll(".pill-nav .nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const rosterGrid = document.getElementById("rosterGrid");
  const matchSummary = document.getElementById("matchSummary");
  const matchesList = document.getElementById("matchesList");
  const matchModal = document.getElementById("matchModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function updateHeaderState() {
    if (!header || !hero) return;
    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle("is-scrolled", heroBottom <= 96);
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      menuToggle.setAttribute("aria-expanded", String(isHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Render 11 Roster Flip Cards
  function renderRoster(filter = "all") {
    if (!rosterGrid) return;

    const filtered = ROSTER_MEMBERS.filter((member) => {
      if (filter === "leader") return member.isLeader;
      if (filter === "main") return member.group === "main";
      if (filter === "sub") return member.group === "sub";
      return true;
    });

    rosterGrid.innerHTML = filtered
      .map((member) => {
        const leaderClass = member.isLeader ? " is-leader" : "";
        const crownIcon = member.isLeader ? "&#9733; " : "";
        return `
          <div class="roster-flip-scene">
            <div
              class="roster-flip-card${leaderClass}"
              role="button"
              tabindex="0"
              aria-pressed="false"
              aria-label="Balik kartu profil ${escapeHtml(member.ign)} (${escapeHtml(member.fullName)})"
            >
              <!-- Sisi Depan: Card Foto -->
              <div class="roster-card roster-face roster-face-front">
                <div class="roster-photo-wrap">
                  <img
                    src="${escapeHtml(member.photo)}"
                    alt="Foto ${escapeHtml(member.ign)} — ${escapeHtml(member.fullName)}"
                    class="roster-photo"
                    loading="lazy"
                  />
                  <span class="role-badge${member.isLeader ? " role-badge-leader" : ""}">
                    ${crownIcon}${escapeHtml(member.badge)}
                  </span>
                  <span class="flip-hint" aria-hidden="true">&#8635; Balik Kartu</span>
                </div>
                <div class="roster-card-footer">
                  <div>
                    <p class="roster-ign">${escapeHtml(member.ign)}</p>
                    <p class="roster-fullname">${escapeHtml(member.fullName)}</p>
                    <p class="roster-role">${escapeHtml(member.role)}</p>
                  </div>
                  <span class="status-dot">Aktif</span>
                </div>
              </div>

              <!-- Sisi Belakang: Setema Elektro Digital + Biodata Umum -->
              <div class="roster-card roster-face roster-face-back">
                <div class="card-back-circuit" aria-hidden="true"></div>
                <div class="card-back-inner">
                  <div class="card-back-top">
                    <span class="card-back-badge">FD-PASS &bull; 2026</span>
                    <span class="card-back-id">${escapeHtml(member.id)}</span>
                  </div>

                  <div class="card-back-identity">
                    <h3 class="card-back-title">${escapeHtml(member.ign)}</h3>
                    <p class="card-back-name">${escapeHtml(member.fullName)}</p>
                    <p class="card-back-motto">&ldquo;${escapeHtml(member.motto)}&rdquo;</p>
                  </div>

                  <dl class="card-back-bio">
                    <div class="bio-cell">
                      <dt>Panggilan</dt>
                      <dd>${escapeHtml(member.nickname)}</dd>
                    </div>
                    <div class="bio-cell">
                      <dt>Tempat, Tgl Lahir</dt>
                      <dd>${escapeHtml(member.birth)}</dd>
                    </div>
                    <div class="bio-cell">
                      <dt>Domisili</dt>
                      <dd>${escapeHtml(member.city)}</dd>
                    </div>
                    <div class="bio-cell">
                      <dt>Pendidikan</dt>
                      <dd>${escapeHtml(member.education)}</dd>
                    </div>
                    <div class="bio-cell">
                      <dt>Hobi</dt>
                      <dd>${escapeHtml(member.hobby)}</dd>
                    </div>
                    <div class="bio-cell">
                      <dt>Hero Favorit</dt>
                      <dd>${escapeHtml(member.heroes)}</dd>
                    </div>
                  </dl>

                  <div class="card-back-footer">
                    <span class="card-back-handle">${escapeHtml(member.handle)}</span>
                    <span class="flip-hint flip-hint-back" aria-hidden="true">&#8635; Sisi Depan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Event delegation for 11 flip cards (click & keyboard)
  if (rosterGrid) {
    const toggleCard = (card) => {
      const isFlipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
    };

    rosterGrid.addEventListener("click", (event) => {
      const card = event.target.closest(".roster-flip-card");
      if (card) toggleCard(card);
    });

    rosterGrid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".roster-flip-card");
      if (!card) return;
      event.preventDefault();
      toggleCard(card);
    });
  }

  // Roster filter tabs (with dynamic counts)
  const rosterCounts = {
    all: ROSTER_MEMBERS.length,
    leader: ROSTER_MEMBERS.filter((m) => m.isLeader).length,
    main: ROSTER_MEMBERS.filter((m) => m.group === "main").length,
    sub: ROSTER_MEMBERS.filter((m) => m.group === "sub").length
  };
  const rosterFilterLabels = {
    all: `Semua (${rosterCounts.all})`,
    leader: `Pemimpin (${rosterCounts.leader})`,
    main: `Main Lineup (${rosterCounts.main})`,
    sub: `Cadangan & Staff (${rosterCounts.sub})`
  };

  document.querySelectorAll("[data-roster-filter]").forEach((btn) => {
    const key = btn.dataset.rosterFilter || "all";
    if (rosterFilterLabels[key]) btn.textContent = rosterFilterLabels[key];
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-roster-filter]").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderRoster(btn.dataset.rosterFilter || "all");
    });
  });

  // Render Match Summary & Match History
  function renderMatchSummary() {
    if (!matchSummary) return;
    const total = MATCH_HISTORY.length;
    const wins = MATCH_HISTORY.filter((m) => m.result === "WIN").length;
    const losses = total - wins;
    const winRate = Math.round((wins / total) * 100);

    matchSummary.innerHTML = `
      <div class="summary-tile">
        <span class="summary-label">Total Pertandingan</span>
        <strong class="summary-val">${total} Match</strong>
      </div>
      <div class="summary-tile">
        <span class="summary-label">Kemenangan (WIN)</span>
        <strong class="summary-val text-green">${wins} Win</strong>
      </div>
      <div class="summary-tile">
        <span class="summary-label">Kekalahan (LOSE)</span>
        <strong class="summary-val">${losses} Lose</strong>
      </div>
      <div class="summary-tile">
        <span class="summary-label">Win Rate Resmi</span>
        <strong class="summary-val text-green">${winRate}%</strong>
      </div>
    `;
  }

  function renderMatches(filter = "all") {
    if (!matchesList) return;
    const filtered = MATCH_HISTORY.filter((m) => filter === "all" || m.result === filter);

    matchesList.innerHTML = filtered
      .map((match) => {
        const isWin = match.result === "WIN";
        return `
          <article class="match-card ${isWin ? "match-win" : "match-lose"}">
            <div class="match-meta-col">
              <span class="match-date">${escapeHtml(match.date)}</span>
              <span class="match-tournament">${escapeHtml(match.tournament)}</span>
              <span class="match-format">${escapeHtml(match.format)} &bull; ${escapeHtml(match.duration)}</span>
            </div>

            <div class="match-scoreboard">
              <div class="team-side team-home">
                <span class="team-tag">FD</span>
                <span class="team-name">FD-Esports</span>
              </div>

              <div class="score-pill">
                <span class="score-num">${match.scoreFd}</span>
                <span class="score-sep">:</span>
                <span class="score-num">${match.scoreOpp}</span>
              </div>

              <div class="team-side team-away">
                <span class="team-tag team-tag-opp">${escapeHtml(match.opponentTag)}</span>
                <span class="team-name">${escapeHtml(match.opponent)}</span>
              </div>
            </div>

            <div class="match-action-col">
              <span class="result-badge ${isWin ? "is-win" : "is-lose"}">${escapeHtml(match.result)}</span>
              <button type="button" class="match-detail-btn" data-match-id="${escapeHtml(match.id)}">
                Detail &rarr;
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Match filter tabs
  document.querySelectorAll("[data-match-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-match-filter]").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderMatches(btn.dataset.matchFilter || "all");
    });
  });

  // Match modal open & close
  function openMatchModal(matchId) {
    const match = MATCH_HISTORY.find((m) => m.id === matchId);
    if (!match || !matchModal || !modalBadge || !modalTitle || !modalBody) return;

    modalBadge.textContent = `${match.tournament} • ${match.format}`;
    modalTitle.textContent = `FD-Esports ${match.scoreFd} - ${match.scoreOpp} ${match.opponent}`;
    modalBody.innerHTML = `
      <dl class="modal-details">
        <div>
          <dt>Tanggal</dt>
          <dd>${escapeHtml(match.date)}</dd>
        </div>
        <div>
          <dt>Status Akhir</dt>
          <dd class="${match.result === "WIN" ? "text-green" : ""}">${escapeHtml(match.result)} (${match.scoreFd} - ${match.scoreOpp})</dd>
        </div>
        <div>
          <dt>MVP Pertandingan</dt>
          <dd>${escapeHtml(match.mvp)}</dd>
        </div>
        <div>
          <dt>Durasi Penentu</dt>
          <dd>${escapeHtml(match.duration)}</dd>
        </div>
      </dl>
      <p class="modal-notes">${escapeHtml(match.notes)}</p>
    `;
    matchModal.hidden = false;
  }

  function closeMatchModal() {
    if (matchModal) matchModal.hidden = true;
  }

  if (matchesList) {
    matchesList.addEventListener("click", (event) => {
      const btn = event.target.closest(".match-detail-btn");
      if (btn) openMatchModal(btn.dataset.matchId);
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeMatchModal);
  if (matchModal) {
    matchModal.addEventListener("click", (event) => {
      if (event.target === matchModal) closeMatchModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMatchModal();
  });

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "management@fd-esports.id";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email ${email} berhasil disalin.`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // Contact form feedback
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("senderName");
      const topicInput = document.getElementById("senderTopic");
      const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Rekan";
      const topic = topicInput ? topicInput.value : "Pesan";
      showToast(`Terima kasih, ${sender}! Permintaan "${topic}" tercatat (mode demo statis).`);
      contactForm.reset();
    });
  }

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  renderRoster("all");
  renderMatchSummary();
  renderMatches("all");
});
