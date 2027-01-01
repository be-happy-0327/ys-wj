/**
 * Simple & Clean Wedding Invitation
 * Korean Mobile 청첩장 - Script
 */

(function () {
  "use strict";

  /* ═══════════════════════════════════════════
     Utility Helpers
     ═══════════════════════════════════════════ */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function getWeddingDateTime() {
    return new Date(`${CONFIG.wedding.date}T${CONFIG.wedding.time}:00`);
  }

  /* ═══════════════════════════════════════════
     Toast
     ═══════════════════════════════════════════ */

  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2500);
  }

  /* ═══════════════════════════════════════════
     Clipboard
     ═══════════════════════════════════════════ */

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;opacity:0;left:-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg || "복사되었습니다");
    } catch {
      showToast("복사에 실패했습니다");
    }
  }

  /* ═══════════════════════════════════════════
     OG Meta Tags
     ═══════════════════════════════════════════ */

  function setMetaTags() {
    const m = CONFIG.meta;
    document.title = m.title;
    const setMeta = (attr, val, content) => {
      const el = document.querySelector(`meta[${attr}="${val}"]`);
      if (el) el.setAttribute("content", content);
    };
    setMeta("property", "og:title", m.title);
    setMeta("property", "og:description", m.description);
    setMeta("property", "og:image", "images/og/2.jpg");
    setMeta("name", "description", m.description);
  }

  /* ═══════════════════════════════════════════
     Curtain (Simple Overlay)
     ═══════════════════════════════════════════ */

  function initCurtain() {
    const curtain = $("#curtain");
    const btn = $("#curtainBtn");
    const namesEl = $("#curtainNames");

    if (CONFIG.useCurtain === false) {
      curtain.style.display = "none";
      return;
    }

    namesEl.innerHTML = `${CONFIG.groom.name} <span class="amp">&amp;</span> ${CONFIG.bride.name}`;
    document.body.classList.add("no-scroll");

    btn.addEventListener("click", () => {
      curtain.classList.add("is-open");
      document.body.classList.remove("no-scroll");
      setTimeout(() => {
        curtain.classList.add("is-hidden");
      }, 500);
    });
  }

  /* ═══════════════════════════════════════════
     Hero Section
     ═══════════════════════════════════════════ */

  // 첫 화면 높이를 처음 연 순간의 화면 높이로 고정.
  // 카카오톡 등 인앱 브라우저는 스크롤하면 툴바가 숨으며 화면이 커지는데,
  // 그때마다 첫 화면 높이(→ 일러스트 크기)가 바뀌지 않게 함. 가로/세로 전환(폭 변화) 때만 다시 잼.
  function lockHeroHeight() {
    const root = document.documentElement;
    let lastWidth = 0;
    const update = () => {
      if (window.innerWidth === lastWidth) return; // 높이만 바뀐 경우(툴바) 무시
      lastWidth = window.innerWidth;
      root.style.setProperty("--hero-h", `${window.innerHeight}px`);
    };
    update();
    window.addEventListener("resize", update);
  }

  function initHero() {
    lockHeroHeight();
    $("#heroPhoto").src = "images/hero/1.png";
    $("#heroTitle").textContent =
      `${CONFIG.groom.name} 그리고 ${CONFIG.bride.name} 결혼합니다`;
    $("#heroEn").innerHTML =
      `The wedding of<br /><span class="hero__en-names">${CONFIG.groom.nameEn} &amp; ${CONFIG.bride.nameEn}</span>`;
    // "2027-03-27" → "27.03.27"
    const [y, m, d] = CONFIG.wedding.date.split("-");
    $("#heroDate").textContent = `${y.slice(2)}.${m}.${d}`;
  }

  /* ═══════════════════════════════════════════
     Countdown
     ═══════════════════════════════════════════ */

  function initCountdown() {
    const countdownEl = $("#countdown");

    if (CONFIG.useCountdown === false) {
      if (countdownEl) countdownEl.style.display = "none";
      return;
    }

    const target = getWeddingDateTime();

    function update() {
      const now = new Date();
      const diff = target - now;
      const labelEl = $("#countdownLabel");

      if (diff <= 0) {
        $("#countDays").textContent = "0";
        $("#countHours").textContent = "00";
        $("#countMinutes").textContent = "00";
        $("#countSeconds").textContent = "00";
        labelEl.textContent = "결혼식이 시작되었습니다";
        return;
      }

      const totalDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
      labelEl.textContent = `결혼식까지 D-${totalDays}`;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      $("#countDays").textContent = days;
      $("#countHours").textContent = String(hours).padStart(2, "0");
      $("#countMinutes").textContent = String(minutes).padStart(2, "0");
      $("#countSeconds").textContent = String(seconds).padStart(2, "0");
    }

    update();
    setInterval(update, 1000);
  }

  /* ═══════════════════════════════════════════
     Greeting Section
     ═══════════════════════════════════════════ */

  function initGreeting() {
    $("#greetingContent").textContent = CONFIG.greeting.content;

    const g = CONFIG.groom;
    const b = CONFIG.bride;

    function parentLine(father, mother, fatherDeceased, motherDeceased) {
      const fd = fatherDeceased ? " deceased" : "";
      const md = motherDeceased ? " deceased" : "";
      return `<span class="${fd}">${father}</span> · <span class="${md}">${mother}</span>`;
    }

    const parentsHTML = `
      <div class="parent-row">
        ${parentLine(g.father, g.mother, g.fatherDeceased, g.motherDeceased)}
        
        의 ${g.relation} <span class="child-name">${g.name}</span>
      </div>
      <div class="parent-row">
        ${parentLine(b.father, b.mother, b.fatherDeceased, b.motherDeceased)}

        의 ${b.relation} <span class="child-name">${b.name}</span>
      </div>
    `;

    $("#greetingParents").innerHTML = parentsHTML;
  }

  /* ═══════════════════════════════════════════
     Calendar Section
     ═══════════════════════════════════════════ */

  function initCalendar() {
    const dt = getWeddingDateTime();

    // Google Calendar link
    const startDate = dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const endDt = new Date(dt.getTime() + 2 * 60 * 60 * 1000);
    const endDate =
      endDt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(CONFIG.groom.name + " & " + CONFIG.bride.name + " 결혼식")}&dates=${startDate}/${endDate}&location=${encodeURIComponent(CONFIG.wedding.venue + " " + CONFIG.wedding.address)}&details=${encodeURIComponent(" ")}`;
    $("#googleCalBtn").href = gcalUrl;

    // ICS download (Apple Calendar)
    $("#icsDownloadBtn").addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Wedding//Invitation//KO",
        "BEGIN:VEVENT",
        `DTSTART:${startDate}`,
        `DTEND:${endDate}`,
        `SUMMARY:${CONFIG.groom.name} & ${CONFIG.bride.name} 결혼식`,
        `LOCATION:${CONFIG.wedding.venue} ${CONFIG.wedding.address}`,
        "DESCRIPTION: ",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], {
        type: "text/calendar;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wedding.ics";
      a.click();
      URL.revokeObjectURL(url);
      showToast("캘린더 파일이 다운로드됩니다");
    });
  }

  /* ═══════════════════════════════════════════
     Gallery Section
     ═══════════════════════════════════════════ */

  /* ═══════════════════════════════════════════
     Swiper (갤러리 페이지 · 사진 팝업 공용)
     viewport 안의 track을 손가락/마우스로 끌어 좌우로 넘김
     ═══════════════════════════════════════════ */

  function createSwiper(viewport, track, onChange) {
    let index = 0;
    let count = 0;
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dragging = false;
    let axis = null; // "x" | "y" | null
    let moved = false;

    function go(i, animate = true) {
      index = Math.max(0, Math.min(count - 1, i));
      track.style.transition = animate ? "transform 0.35s ease" : "none";
      track.style.transform = `translateX(${-index * 100}%)`;
      if (onChange) onChange(index);
    }

    viewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = false;
      axis = null;
      dx = 0;
      startX = e.clientX;
      startY = e.clientY;
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const x = e.clientX - startX;
      const y = e.clientY - startY;
      if (axis === null) {
        if (Math.abs(x) < 6 && Math.abs(y) < 6) return;
        axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
        if (axis === "x") {
          viewport.setPointerCapture(e.pointerId);
          track.style.transition = "none";
        }
      }
      if (axis !== "x") return;
      moved = true;
      dx = x;
      // 첫/마지막 장에서는 저항감 있게
      const atEdge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
      const offset = atEdge ? dx / 3 : dx;
      track.style.transform = `translateX(calc(${-index * 100}% + ${offset}px))`;
    });

    function end() {
      if (!dragging) return;
      dragging = false;
      if (axis !== "x") return;
      const threshold = Math.min(50, viewport.clientWidth * 0.15);
      if (dx < -threshold) go(index + 1);
      else if (dx > threshold) go(index - 1);
      else go(index);
    }

    viewport.addEventListener("pointerup", end);
    viewport.addEventListener("pointercancel", end);

    // 끌기 후에 발생하는 click은 무시 (사진이 열리거나 팝업이 닫히지 않도록)
    viewport.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
          moved = false;
        }
      },
      true,
    );

    return {
      go,
      setCount(n) {
        count = n;
      },
      get index() {
        return index;
      },
    };
  }

  /* ═══════════════════════════════════════════
     Gallery Section (Polaroid Board)
     ═══════════════════════════════════════════ */

  function initGallery(thumbs, originals) {
    const board = $("#galleryGrid");
    const placeholder = board.querySelector(".loading-placeholder");
    if (placeholder) placeholder.remove();

    if (thumbs.length === 0) {
      const gallerySection = $("#gallery");
      if (gallerySection) gallerySection.style.display = "none";
      return;
    }

    thumbs.forEach((thumbSrc, i) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "polaroid__item";
      item.setAttribute("aria-label", `사진 ${i + 1} 크게 보기`);
      item.innerHTML = `<img src="${thumbSrc}" alt="" decoding="async" draggable="false">`;
      const pos = CONFIG.gallery.positions && CONFIG.gallery.positions[i + 1];
      if (pos) item.firstElementChild.style.objectPosition = pos;
      item.addEventListener("click", () => openPhotoModal(originals, i));
      board.appendChild(item);
    });
  }

  /* ═══════════════════════════════════════════
     Photo Modal (blur 배경 + 좌우 슬라이드)
     ═══════════════════════════════════════════ */

  let modalImages = [];
  let modalSwiper = null;

  // 현재 사진과 양 옆 사진만 미리 불러오기
  function loadModalSlide(i) {
    const img = $$("#modalTrack img")[i];
    if (img && !img.getAttribute("src")) img.src = modalImages[i];
  }

  function onModalChange(i) {
    loadModalSlide(i - 1);
    loadModalSlide(i);
    loadModalSlide(i + 1);
    $("#modalCounter").textContent = `${i + 1} / ${modalImages.length}`;
    $("#modalPrev").style.visibility = i > 0 ? "" : "hidden";
    $("#modalNext").style.visibility =
      i < modalImages.length - 1 ? "" : "hidden";
  }

  function openPhotoModal(images, index) {
    if (images !== modalImages) {
      modalImages = images;
      $("#modalTrack").innerHTML = images
        .map(
          () =>
            '<div class="photo-modal__slide"><img class="photo-modal__img" alt="사진" draggable="false"></div>',
        )
        .join("");
      modalSwiper.setCount(images.length);
    }
    modalSwiper.go(index, false);
    $("#photoModal").classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function closePhotoModal() {
    $("#photoModal").classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  function modalNavigate(dir) {
    modalSwiper.go(modalSwiper.index + dir);
  }

  function initPhotoModal() {
    modalSwiper = createSwiper(
      $("#modalContainer"),
      $("#modalTrack"),
      onModalChange,
    );

    $("#modalClose").addEventListener("click", closePhotoModal);
    $("#modalPrev").addEventListener("click", () => modalNavigate(-1));
    $("#modalNext").addEventListener("click", () => modalNavigate(1));

    // 사진·버튼 바깥(흐린 배경)을 누르면 닫기
    const modal = $("#photoModal");
    modal.addEventListener("click", (e) => {
      if (!e.target.closest("img, button, .photo-modal__controls"))
        closePhotoModal();
    });

    // 팝업이 열려 있는 동안 손가락 확대(핀치 줌) 막기
    // (iOS Safari는 viewport 설정을 무시하므로 제스처 이벤트를 직접 막음)
    const isOpen = () => modal.classList.contains("is-open");
    ["gesturestart", "gesturechange", "gestureend"].forEach((type) =>
      document.addEventListener(
        type,
        (e) => {
          if (isOpen()) e.preventDefault();
        },
        { passive: false },
      ),
    );
    modal.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length > 1) e.preventDefault();
      },
      { passive: false },
    );

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") closePhotoModal();
      if (e.key === "ArrowLeft") modalNavigate(-1);
      if (e.key === "ArrowRight") modalNavigate(1);
    });
  }

  /* ═══════════════════════════════════════════
     Location Section
     ═══════════════════════════════════════════ */

  function initLocation() {
    const w = CONFIG.wedding;
    const setText = (sel, value) => {
      const el = $(sel);
      if (el) el.textContent = value;
    };
    renderAddress($("#locationAddress"), w.address);
    setText("#locationVenue", `${w.venue} ${w.hall}`);
    setText("#locationHall", w.hall);
    setText("#locationTel", w.tel ? `Tel. ${w.tel}` : "");
    setText("#addressBoxAddr", w.address);
    setText("#addressBoxVenue", w.venue);

    const kakaoBtn = $("#kakaoMapBtn");
    if (kakaoBtn) kakaoBtn.href = w.mapLinks.kakao || "#";
    const naverBtn = $("#naverMapBtn");
    if (naverBtn) naverBtn.href = w.mapLinks.naver || "#";

    const copyBtn = $("#copyAddressBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyToClipboard(w.address, "주소가 복사되었습니다");
      });
    }

    const addressEl = $("#locationAddress");
    if (addressEl) {
      addressEl.addEventListener("click", () => {
        copyToClipboard(w.address, "주소가 복사되었습니다");
      });
    }

    initNaverMap();
    initTransport();
  }

  // 주소는 한 줄로, 복사 아이콘(⧉)은 마지막 단어와 같은 줄에 붙어 다니게 렌더링
  function renderAddress(el, address) {
    if (!el) return;
    el.textContent = "";
    const rest = address;
    const lastSpace = rest.lastIndexOf(" ");
    const tail = document.createElement("span");
    tail.className = "location__address-tail";
    tail.textContent = rest.slice(lastSpace + 1);
    el.append(rest.slice(0, lastSpace + 1), tail);
  }

  function initTransport() {
    const list = CONFIG.transport;
    const container = document.getElementById("transportList");
    if (!list || !Array.isArray(list) || !container) return;

    list.forEach((t) => {
      const item = document.createElement("div");
      item.className = "transport__item";
      item.innerHTML = `
        <p class="transport__title">${t.icon || ""} ${t.title || ""}</p>
        <p class="transport__desc">${t.desc || ""}</p>
      `;
      container.appendChild(item);
    });
  }

  function initNaverMap() {
    const m = CONFIG.naverMap;
    const mapEl = document.getElementById("naverMap");
    if (!m || !m.clientId || !mapEl) return;

    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(m.clientId)}`;
    script.async = true;
    script.onload = () => {
      if (typeof naver === "undefined" || !naver.maps) return;
      const position = new naver.maps.LatLng(m.lat, m.lng);
      const map = new naver.maps.Map(mapEl, {
        center: position,
        zoom: m.zoom || 17,
        zoomControl: true,
        zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT },
      });
      new naver.maps.Marker({
        position,
        map,
        title: CONFIG.wedding.venue,
      });
    };
    document.head.appendChild(script);
  }

  /* ═══════════════════════════════════════════
     Account Section (축의금)
     ═══════════════════════════════════════════ */

  function renderAccounts(accounts, containerId) {
    const container = $(`#${containerId}`);
    accounts.forEach((acc) => {
      const li = document.createElement("li");
      li.className = "account-row";
      const accountText = `${acc.bank} ${acc.number}`;
      li.innerHTML = `
        <div class="account-row__info">
          <p class="account-row__bank">${acc.bank} ${acc.number}</p>
          <p class="account-row__name">${acc.role} ${acc.name || ""}</p>
        </div>
        <button class="account-row__copy" data-account="${accountText}">복사하기</button>
      `;
      container.appendChild(li);
    });
  }

  function initAccounts() {
    renderAccounts(CONFIG.accounts.groom, "groomAccountList");
    renderAccounts(CONFIG.accounts.bride, "brideAccountList");

    // 신랑측 / 신부측 버튼: 누른 쪽 계좌 펼치기
    // 같은 버튼 다시 누르면 접기, 다른 쪽 누르면 펼친 채로 바꿔 보여주기
    const panel = $("#accountPanel");
    const tabs = $$(".account__tab");
    const groups = $$(".account-group[data-side]");
    let openSide = null;

    function showSide(side) {
      openSide = side;
      const open = side !== null;
      panel.classList.toggle("is-open", open);
      panel.inert = !open;
      tabs.forEach((t) => {
        const active = t.dataset.side === side;
        t.classList.toggle("is-open", active);
        t.setAttribute("aria-expanded", String(active));
      });
      if (open) groups.forEach((g) => (g.hidden = g.dataset.side !== side));
    }

    tabs.forEach((t) =>
      t.addEventListener("click", () =>
        showSide(openSide === t.dataset.side ? null : t.dataset.side),
      ),
    );

    // Copy account delegates
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".account-row__copy");
      if (!btn) return;
      const text = btn.dataset.account;
      copyToClipboard(text, "계좌번호가 복사되었습니다");
    });
  }

  /* ═══════════════════════════════════════════
     Footer
     ═══════════════════════════════════════════ */

  /* ═══════════════════════════════════════════
     Background Music
     ═══════════════════════════════════════════ */

  function initBgm() {
    const btn = $("#bgmToggle"); // 카세트테이프
    const audio = $("#bgmAudio");
    if (!btn || !audio) return;

    if (!CONFIG.bgm || CONFIG.bgm.enabled === false || !CONFIG.bgm.file) {
      btn.disabled = true;
      return;
    }

    audio.src = CONFIG.bgm.file;
    audio.volume =
      typeof CONFIG.bgm.volume === "number" ? CONFIG.bgm.volume : 0.5;

    function setPlayingUI(isPlaying) {
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
    }

    async function tryPlay() {
      try {
        await audio.play();
        setPlayingUI(true);
        return true;
      } catch {
        setPlayingUI(false);
        return false;
      }
    }

    function pause() {
      audio.pause();
      setPlayingUI(false);
    }

    btn.addEventListener("click", () => {
      if (audio.paused) tryPlay();
      else pause();
    });

    setPlayingUI(false);

    // 링크를 열면 바로 재생 시도.
    // 대부분의 휴대폰 브라우저는 소리 있는 자동재생을 막기 때문에,
    // 막히면 화면을 처음 터치(손을 뗄 때)/클릭하는 순간 재생한다.
    // (스크롤·손가락 대기만으로는 브라우저가 재생을 허락하지 않음)
    tryPlay().then((ok) => {
      if (ok) return;
      const events = ["touchend", "pointerup", "click", "keydown"];
      const removeAll = () =>
        events.forEach((t) =>
          window.removeEventListener(t, startOnFirstGesture, true),
        );
      async function startOnFirstGesture(e) {
        // 카세트 자체를 눌렀다면 카세트의 click이 재생을 처리 (켜졌다 바로 꺼지는 것 방지)
        if (e.target instanceof Element && e.target.closest("#bgmToggle")) {
          removeAll();
          return;
        }
        if (!audio.paused) {
          removeAll();
          return;
        }
        if (await tryPlay()) removeAll(); // 실패하면 다음 터치에서 다시 시도
      }
      events.forEach((t) =>
        window.addEventListener(t, startOnFirstGesture, {
          capture: true,
          passive: true,
        }),
      );
    });
  }

  function initShare() {
    const btn = $("#shareBtn");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      const url = window.location.href;
      const title = CONFIG.meta.title;
      const text = CONFIG.meta.description;

      if (navigator.share) {
        try {
          await navigator.share({ title, text, url });
        } catch {
          // 사용자가 공유 취소했거나 실패 — 무시
        }
      } else {
        copyToClipboard(url, "링크가 복사되었습니다");
      }
    });
  }

  /* ═══════════════════════════════════════════
     Loading Placeholders
     ═══════════════════════════════════════════ */

  function showLoadingPlaceholders() {
    const galleryGrid = $("#galleryGrid");

    const placeholderHTML =
      '<div class="loading-placeholder"><span class="loading-dot"></span><span class="loading-dot"></span><span class="loading-dot"></span></div>';

    if (galleryGrid) galleryGrid.innerHTML = placeholderHTML;
  }

  /* ═══════════════════════════════════════════
     Scroll Animations (IntersectionObserver)
     ═══════════════════════════════════════════ */

  function initScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    $$(".animate-item").forEach((el) => observer.observe(el));

    // Re-observe dynamically added items
    const mutObs = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.classList && node.classList.contains("animate-item")) {
            observer.observe(node);
          }
          if (node.querySelectorAll) {
            node
              .querySelectorAll(".animate-item")
              .forEach((el) => observer.observe(el));
          }
        });
      });
    });

    mutObs.observe(document.body, { childList: true, subtree: true });
  }

  /* ═══════════════════════════════════════════
     Init
     ═══════════════════════════════════════════ */

  function init() {
    setMetaTags();
    initCurtain();
    initHero();
    initCountdown();
    initGreeting();
    initCalendar();

    showLoadingPlaceholders();

    initPhotoModal();
    initLocation();
    initAccounts();
    initShare();
    initBgm();
    initScrollAnimations();

    // Gallery: 카운트 기반 즉시 빌드 (자동 감지 없음 → 초기 로딩 빠름)
    const galleryThumbs = Array.from(
      { length: CONFIG.gallery.count },
      (_, i) => `images/gallery/thumb/${i + 1}.jpg`,
    );
    // 팝업에는 웹용으로 줄인 사진 사용 (scripts/make-gallery.py 로 생성)
    const galleryOriginals = galleryThumbs.map((p) =>
      p.replace("/gallery/thumb/", "/gallery/large/"),
    );
    initGallery(galleryThumbs, galleryOriginals);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
