// 1. 티켓 열기 / 다시 보기
const portal = document.querySelector('#ticketPortal');
const stage = document.querySelector('#behindStage');
const steps = document.querySelectorAll('.stepper-node');

const menuBtn = document.querySelector('#menuBtn');
const mobileMenu = document.querySelector('#mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
steps.forEach((step) => step.addEventListener('click', () => mobileMenu.classList.remove('open')));

function setStep(idx) {
  steps.forEach((s) => s.classList.remove('active'));
  document.querySelector(`[data-step-nav="${idx}"]`).classList.add('active');
}

function openTicket() {
  portal.classList.add('open');
  stage.classList.add('open');
  document.querySelector('body').classList.remove('ticket-locked');
}

function closeTicket() {
  setTimeout(() => {
    portal.classList.remove('open');
    stage.classList.remove('open');
    document.querySelector('body').classList.add('ticket-locked');
  }, 80);
  setStep(0);
}

portal.addEventListener('click', openTicket);
document.querySelector('#boardNowBtn').addEventListener('click', openTicket);
document.querySelector('#topReplayBtn').addEventListener('click', closeTicket);
document.querySelector('#backToTopBtn').addEventListener('click', closeTicket);

steps.forEach((step) => {
  step.addEventListener('click', () => {
    steps.forEach((s) => s.classList.remove('active'));
    step.classList.add('active');
  });
});

// 2. 프로젝트 데이터 & 아카이브 필터링
const projects = [
  {
    id: 'pic-tour',
    gate: 'GATE 01 · UX / WEB SERVICE',
    category: 'ux',
    thumb: 'PIC-TOUR',
    title: 'Pic-Tour (픽투어)',
    sub: '"검색은 그만, 사진 보고 떠나요"',
    badge: 'badge-aqua',
    tags: ['UX Research', 'Interactive Web', 'GitHub Pages'],
    metrics: '발권 완료율 90% · 탐색 1~2분 단축',
    problem: '포털 사이트에서 여행지를 검색하는 데 평균 15분 이상 걸리며 발생하는 텍스트 정보 과잉과 선택 피로도.',
    solution: '지역명·설명을 블라인드 처리하고 순수 풍경 사진의 색감과 분위기만으로 취향을 분석해 감성 보딩패스를 발권하는 웹 플랫폼을 직접 구현·배포했습니다.',
    outcome: '2030 타깃 30여 명 대상 사용성 테스트에서 90% 이상 발권 완료율을 기록하고, 75%가 비수도권 숨은 명소를 새롭게 인지했습니다.',
    links: [{ label: 'Pic-Tour 기획서 원문 ↗', url: 'https://drive.google.com/open?id=1WEnd8wsXwd1eBrpLZYrLSX22C0IH2C4wrt9c6hDnvvo' }]
  },
  {
    id: 'revive',
    gate: 'GATE 02 · AI / BRAND IDENTITY',
    category: 'ai',
    thumb: 're:vive',
    title: 're:vive (리바이브)',
    sub: '탄소 저감량 데이터 기반 플렉서블 로고',
    badge: 'badge-lime',
    tags: ['Flexible Logo', 'AI Upcycling', 'Brand System'],
    metrics: '11개 노드 · 0.3초 도미노 순차 드로잉',
    problem: '단순히 정적인 친환경 로고만으로는 유저의 지속적인 리사이클링 실천 동기를 자극하기 어려웠습니다.',
    solution: 'AI가 측정한 탄소 저감량에 따라 주황색 유저 노드가 뫼비우스 띠 궤도를 따라 실시간으로 채워지는 가변형 로고타이프를 설계했습니다.',
    outcome: '로고가 미완성 상태일 때 느껴지는 시각적 결핍을 완성 욕구로 전환해, 기술과 인간을 잇는 "다정한 공학" 아이덴티티를 확립했습니다.',
    links: [{ label: 're:vive 브랜드 문서 ↗', url: 'https://drive.google.com/open?id=1KpwjNkI6W4Mv0nF8i8lMgMqXAuCM-Hy4zCddPk9ct90' }]
  },
  {
    id: 'vending-redesign',
    gate: 'GATE 03 · SERVICE REDESIGN',
    category: 'redesign',
    thumb: 'VENDING UX',
    title: '자판기 리디자인 (수요·예약 연동)',
    sub: '투명 자판기 + 실시간 잔량·기부 웹 서비스',
    badge: 'badge-aqua',
    tags: ['Hardware Redesign', 'QR Auth', 'Web Portal'],
    metrics: '위치별 잔량 체크 · 개인 수량 관리 UI',
    problem: '기존 위생용품 자판기는 내부 잔량 확인이 어렵고, 관리·리필 비효율과 사용량 불균형 문제가 반복되었습니다.',
    solution: '투명 케이스와 학생증 QR 정량 배출·분리형 기부함으로 기기를 리디자인하고, 포털 ID 연동 개인별 사용·기부 수량 체크 웹 화면을 설계했습니다.',
    outcome: '물리적 하드웨어와 실시간 위치·예약·자동 리필 알림 웹 서비스를 하나로 묶어 문제와 솔루션의 논리적 일치를 구현했습니다.',
    links: [{ label: '자판기 리디자인 문서 ↗', url: 'https://docs.google.com/document/d/1Wbi1xx6BDaQJ3VQb2mO9htoc1G7J7CZKwGts9yrK0Q8/edit' }]
  },
  {
    id: 'whynot-instagram',
    gate: 'GATE 04 · UX REDESIGN & REELS',
    category: 'redesign',
    thumb: 'WHY NOT EASY?',
    title: 'Why not easy? & 인스타 빌드로그',
    sub: '@whynot_ezi 일상 사물 UX · 작업 영상 아카이브',
    badge: 'badge-blush',
    tags: ['Object UX', 'Instagram Reels', 'Build Log'],
    metrics: '영상 6편 수록 · 3열 피드 전략 기획',
    problem: '노먼 도어처럼 어포던스가 무너진 일상 사물의 불편함과 서비스디자인공학의 피지컬 제작 과정을 대중에게 쉽게 전달하고 싶었습니다.',
    solution: '일상 UX 분석과 과제 빌드로그를 매거진형 3열 피드로 기획하고, 실제 작업 녹화·릴스 소스(6개 영상 클립)를 아카이빙했습니다.',
    outcome: '개념 설명에 그치지 않고 실제 제작 과정 영상과 시각 통일 룰을 결합해 디자이너-메이커 정체성을 선명하게 기록했습니다.',
    links: [
      { label: 'Instagram 영상 폴더 열기 ↗', url: 'https://drive.google.com/drive/folders/16v6d0BnbpTDn8o3KTDLPq_oYkivci-dd' },
      { label: '클립 01 ↗', url: 'https://drive.google.com/file/d/1BS96LKmFndSCRTYTBMhHJSshDui7uNDD/view?usp=drivesdk' },
      { label: '클립 02 ↗', url: 'https://drive.google.com/file/d/121AoRl2Rm7xQTHgPw-j6Ki_ZaZ8vDUTH/view?usp=drivesdk' },
      { label: '클립 03 ↗', url: 'https://drive.google.com/file/d/1V6rUuyzbBBSTfVsc4OJLw_HbXsOJ2xry/view?usp=drivesdk' }
    ]
  },
  {
    id: 'universal-exhibition',
    gate: 'GATE 05 · UNIVERSAL DESIGN',
    category: 'universal',
    thumb: 'UNIVERSAL',
    title: '유니버설 디자인 체험 전시 & 제품',
    sub: '불편을 직접 경험하고 개선을 만나다',
    badge: 'badge-blush',
    tags: ['Exhibition', '3D Simulation', 'Hydraulic Window'],
    metrics: '공간 동선 · 3D 시뮬레이션 검증',
    problem: '비장애인 관람객에게 유니버설 디자인의 필요성을 단순 패널로만 전달하면 공감이 얕아지는 한계가 있었습니다.',
    solution: '시각·청각·손 사용 제약을 체험한 뒤 보조 도구를 만나는 전시 동선과 3D 공간 시뮬레이션, 버튼식 유압 창문 개폐장치를 설계했습니다.',
    outcome: '디자인이 단순한 심미성을 넘어 모두가 동등하게 삶을 누리게 돕는 사회적 도구임을 공간·제품 경험으로 전달했습니다.',
    links: [{ label: '활동 기록 원문 보기 ↗', url: 'https://drive.google.com/open?id=1ZF_UnZz93lNwW31n7XJTBAcc8sUQ_5S81GoYQnlekXk' }]
  },
  {
    id: 'cultural-goods',
    gate: 'GATE 06 · VISUAL & EDITORIAL',
    category: 'universal',
    thumb: 'BROCHURE',
    title: '문화재 브로슈어 & 일러스트 굿즈',
    sub: '오구라 컬렉션 · 유럽 컬러링북 · 코믹월드 부스',
    badge: 'badge-mist',
    tags: ['Editorial', 'Character', 'Booth Curation'],
    metrics: '다국어 브로슈어 · 부스 큐레이션',
    problem: '해외 미환수 문화재 이슈나 여행 기억, 굿즈 부스처럼 각기 다른 타깃에게 메시지를 직관적으로 각인시킬 시각 매체가 필요했습니다.',
    solution: '유물 이동 지도와 이중 언어를 도식화한 브로슈어, 사진 변환 컬러링북, 타깃 유대감을 반영한 캐릭터 키링 부스를 기획·제작했습니다.',
    outcome: '매체 특성에 맞는 시각 정보 구조화와 현장 실행·협업 역량을 프로젝트 전반에 걸쳐 증명했습니다.'
  }
];

const filterBtns = document.querySelectorAll('.filter-btn');

function renderWorks(cat) {
  let html = '';
  for (const p of projects) {
    if (cat !== 'all' && p.category !== cat) continue;
    let tagsHtml = '';
    for (const t of p.tags) {
      tagsHtml += `<span class="chip">${t}</span>`;
    }
    html += `
      <article class="work-ticket" data-id="${p.id}">
        <div>
          <div class="card-top">
            <span class="badge ${p.badge}">${p.gate}</span>
            <span class="card-year">BOARDING ↗</span>
          </div>
          <div class="work-content-row">
            <div class="work-text">
              <h3>${p.title}</h3>
              <p class="work-sub">${p.sub}</p>
              <p class="work-prob">${p.problem}</p>
            </div>
            <div class="work-thumb">${p.thumb}</div>
          </div>
        </div>
        <div class="work-foot">
          <div class="chip-row">${tagsHtml}</div>
          <span class="work-metric">${p.metrics}</span>
        </div>
      </article>
    `;
  }

  document.querySelector('#ticketGrid').innerHTML = html;
  document.querySelectorAll('.work-ticket').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderWorks(btn.dataset.filter);
  });
});

document.querySelectorAll('.preview-card-link').forEach((link) => {
  link.addEventListener('click', () => {
    const cat = link.dataset.jumpCat;
    filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === cat));
    renderWorks(cat);
    setStep(2);
  });
});

renderWorks('all');

// 3. 설계 노트 탭 & 작업 방식 스텝 전환
const fieldTabs = [
  {
    qBadge: 'badge-aqua',
    qTitle: '“왜 여행지를 고르는 데만 15분 이상이 걸릴까?”',
    qDesc: '기존 여행 앱의 과도한 리뷰와 텍스트 리스트 대신, 지역명을 가린 순수 풍경 사진의 색감과 분위기만으로 취향을 분석해 감성 보딩패스를 발권하는 역발상 플로우를 설계했습니다.',
    aBadge: 'badge-lime',
    aTitle: 'GitHub Pages 배포 & 30여 명 사용성 테스트',
    aDesc: '시안에 멈추지 않고 직접 인터랙티브 웹을 배포해 2030 타깃 30여 명의 발권 완료율 90%, 탐색 시간 1~2분 단축, 비수도권 숨은 명소 인지율 75%를 확인했습니다.'
  },
  {
    qBadge: 'badge-lime',
    qTitle: '“정적인 친환경 로고를 행동의 동기로 바꿀 수 있을까?”',
    qDesc: '유저가 미완성 로고에서 느끼는 시각적 결핍을 완성 욕구로 전환하기 위해, AI가 측정한 탄소 저감량에 맞춰 주황색 유저 노드가 뫼비우스 띠를 따라 채워지도록 설계했습니다.',
    aBadge: 'badge-aqua',
    aTitle: '11개 노드 · 0.3초 도미노 순차 드로잉',
    aDesc: '데이터 수치 변화가 즉각적인 조형 완성으로 이어지는 플렉서블 아이덴티티를 구축해 기술과 인간을 잇는 “다정한 공학”의 방향성을 구체화했습니다.'
  },
  {
    qBadge: 'badge-blush',
    qTitle: '“일상 사물의 불편함과 제작 과정을 어떻게 기록할까?”',
    qDesc: '투명 자판기 + QR 정량 배출 리디자인으로 하드웨어와 웹을 연결했고, @whynot_ezi 매거진형 3열 피드로 노먼 도어 등 일상 UX 분석과 피지컬 제작 과정을 아카이빙했습니다.',
    aBadge: 'badge-aqua',
    aTitle: '6개 작업 영상 클립 & Drive 아카이브 연동',
    aDesc: '자판기 위치·잔량 확인 웹 화면 기획과 함께, 실제 제작 과정을 담은 6편의 릴스 소스 영상을 Google Drive 폴더에 정리해 디자이너-메이커 역량을 증명했습니다.'
  },
  {
    qBadge: 'badge-mist',
    qTitle: '“경험의 장벽을 낮추는 공간·제품·에디토리얼의 역할은?”',
    qDesc: '손을 쓰지 못하는 상황을 체험한 뒤 보조 도구를 만나는 유니버설 전시 동선, 버튼식 유압 창문 개폐장치, 오구라 컬렉션 환수 이슈 다국어 브로슈어를 기획했습니다.',
    aBadge: 'badge-blush',
    aTitle: '3D 공간 시뮬레이션 & 코믹월드 부스 현장 검증',
    aDesc: '3D 시뮬레이션으로 동선을 검증하고, 유럽 컬러링북과 캐릭터 키링 부스 시장조사·운영까지 완주하며 온라인과 오프라인을 넘나드는 실행력을 쌓았습니다.'
  }
];

const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const data = fieldTabs[btn.dataset.tab];
    document.querySelector('#fieldTabPanel').innerHTML = `
      <div class="tab-grid">
        <div class="tab-col">
          <span class="mini-badge ${data.qBadge}">CORE QUESTION</span>
          <h4>${data.qTitle}</h4>
          <p>${data.qDesc}</p>
        </div>
        <div class="tab-col">
          <span class="mini-badge ${data.aBadge}">ENGINEERING &amp; VALIDATION</span>
          <h4>${data.aTitle}</h4>
          <p>${data.aDesc}</p>
        </div>
      </div>
    `;
  });
});

const stepDetails = [
  '<strong class="accent-text">[STEP 01]</strong> "왜 여행지를 고르는데 15분이나 걸릴까?"라는 질문에서 Pic-Tour가 출발했고, "손을 쓰지 못하는 상황"에서 유니버설 디자인이 시작되었습니다.',
  '<strong class="accent-text">[STEP 02]</strong> Figma 프로토타이핑과 AI 도구를 결합해, re:vive의 탄소 저감량 연동 로고처럼 데이터와 감성이 맞물리는 인터페이스를 설계합니다.',
  '<strong class="accent-text">[STEP 03]</strong> 디자인 시안에 멈추지 않고 GitHub Pages 등에 직접 반응형 웹을 배포해 누구나 바로 눌러볼 수 있는 살아있는 결과물을 만듭니다.',
  '<strong class="accent-text">[STEP 04]</strong> 30여 명 대상 사용성 테스트로 탐색 시간 단축(1~2분)과 발권 완료율(90%) 같은 구체적인 지표를 확보해 설계의 타당성을 검증합니다.'
];

const stepCards = document.querySelectorAll('.step-card');
stepCards.forEach((card) => {
  card.addEventListener('click', () => {
    stepCards.forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    document.querySelector('#stepDetailBox').innerHTML = stepDetails[card.dataset.step];
  });
});

// 4. 케이스 스터디 모달 & 문의 토스트
const modal = document.querySelector('#caseModal');
const closeModal = () => modal.classList.remove('open');

function openModal(id) {
  let item = null;
  for (const p of projects) {
    if (p.id === id) item = p;
  }
  if (!item) return;

  modal.querySelector('#modalGate').textContent = item.gate;
  modal.querySelector('#modalTitle').textContent = item.title;
  modal.querySelector('#modalMetrics').textContent = item.metrics;

  let linksHtml = '';
  if (item.links) {
    let chips = '';
    for (const l of item.links) {
      chips += `<a href="${l.url}" target="_blank" class="modal-link-chip">${l.label}</a>`;
    }
    linksHtml = `
      <div class="modal-section">
        <strong>ATTACHED LINKS · 관련 자료 및 영상 아카이브</strong>
        <div class="modal-links">${chips}</div>
      </div>
    `;
  }

  modal.querySelector('#modalBody').innerHTML = `
    <div class="modal-section"><strong>01 · PROBLEM</strong><p>${item.problem}</p></div>
    <div class="modal-section"><strong>02 · DESIGN &amp; ENGINEERING</strong><p>${item.solution}</p></div>
    <div class="modal-section"><strong>03 · OUTCOME</strong><p>${item.outcome}</p></div>
    ${linksHtml}
  `;
  modal.classList.add('open');
}

document.querySelector('#closeModalBtn').addEventListener('click', closeModal);
document.querySelector('#modalDoneBtn').addEventListener('click', closeModal);
document.querySelectorAll('.spotlight-modal-btn').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.openId));
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelector('#copyEmailBtn').addEventListener('click', () => {
  const toast = document.querySelector('#toastMsg');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
});

// 5. 라이브러리 (Typed.js & Swiper.js) + 스크롤 애니메이션
if (typeof Typed !== 'undefined') {
  document.querySelector('#typedQuote').textContent = '';
  new Typed('#typedQuote', {
    strings: [
      '기술과 사람을 다정하게 잇는 여정으로 초대합니다',
      '일상의 불편을 웹과 프로토타입으로 푸는 다정한 공학'
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 2200,
    loop: true
  });
}

if (typeof Swiper !== 'undefined') {
  new Swiper('.spotlight-swiper', {
    loop: true,
    autoplay: { delay: 4500 },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
  });
}

const topBtn = document.querySelector('#top-btn');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelector('.site-header').classList.toggle('scrolled', y > 40);
  topBtn.classList.toggle('show', y > 500);

  const checkY = y + 240;
  if (checkY >= document.querySelector('#contact-section').offsetTop) setStep(4);
  else if (checkY >= document.querySelector('#about-section').offsetTop) setStep(3);
  else if (checkY >= document.querySelector('#works-section').offsetTop) setStep(2);
  else if (checkY >= document.querySelector('#spotlight-section').offsetTop) setStep(1);
  else setStep(0);
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));