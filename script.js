const header = document.querySelector(".site-header");
const hero = document.querySelector(".hero");
const menuToggle = document.querySelector(".menu-toggle");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("[data-case-image]");
const lightboxTitle = lightbox?.querySelector("#case-modal-title");
const lightboxProblem = lightbox?.querySelector("[data-case-problem]");
const lightboxWork = lightbox?.querySelector("[data-case-work]");
const lightboxResult = lightbox?.querySelector("[data-case-result]");
const lightboxClose = lightbox?.querySelector(".case-modal-close");
const lightboxPrev = lightbox?.querySelector("[data-case-prev]");
const lightboxNext = lightbox?.querySelector("[data-case-next]");
const photoModal = document.querySelector(".photo-modal");
const photoModalImage = photoModal?.querySelector("[data-photo-modal-image]");
const photoModalClose = photoModal?.querySelector(".photo-modal-close");
const photoModalPrev = photoModal?.querySelector("[data-photo-modal-prev]");
const photoModalNext = photoModal?.querySelector("[data-photo-modal-next]");
const portfolioShowcase = document.querySelector(".portfolio-showcase");
const portfolioImage = document.querySelector("[data-portfolio-image]");
const portfolioTitle = document.querySelector("[data-portfolio-title]");
const portfolioProblem = document.querySelector("[data-portfolio-problem]");
const portfolioWork = document.querySelector("[data-portfolio-work]");
const portfolioResult = document.querySelector("[data-portfolio-result]");
const portfolioCurrent = document.querySelector("[data-portfolio-current]");
const portfolioTotal = document.querySelector("[data-portfolio-total]");
const portfolioPrev = document.querySelector("[data-portfolio-prev]");
const portfolioNext = document.querySelector("[data-portfolio-next]");
const portfolioPhotoPrev = document.querySelector("[data-portfolio-photo-prev]");
const portfolioPhotoNext = document.querySelector("[data-portfolio-photo-next]");
const quizModal = document.querySelector(".quiz-modal");
const quizModalContent = quizModal?.querySelector(".quiz-modal-content");
const quizModalClose = quizModal?.querySelector(".quiz-modal-close");
const customCursor = document.querySelector("#custom-cursor");
const mapShell = document.querySelector(".map-shell");
let modalQuizController = null;
let quizNoticeTimer = null;
let activePortfolioCase = 0;
let activePortfolioImage = 0;
const COOKIE_STORAGE_KEY = "laitos_cookie_accepted";
const TYPO_IGNORE_SELECTOR = "script, style, textarea, input, select, option, code, pre, svg";
const TYPO_SHORT_WORDS_PATTERN =
  /(^|[\s([{«„“"'’])((?:из-за)|а|без|бы|в|во|да|для|до|же|за|и|из|или|к|как|ко|ли|на|над|не|но|о|об|обо|от|по|под|при|про|с|со|то|у|что)[^\S\u00A0]+(?=\S)/giu;

function protectShortWords(text) {
  let result = text;
  let previous = "";

  while (result !== previous) {
    previous = result;
    result = result.replace(TYPO_SHORT_WORDS_PATTERN, "$1$2\u00A0");
  }

  return result;
}

function applyTypography(root = document.body) {
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest(TYPO_IGNORE_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  let node = walker.nextNode();

  while (node) {
    nodes.push(node);
    node = walker.nextNode();
  }

  nodes.forEach((textNode) => {
    textNode.nodeValue = protectShortWords(textNode.nodeValue);
  });
}

const portfolioCases = [
  {
    title: "BMW 3 Series E46\nУстановка двухрежимных ангельских глазок",
    images: ["assets/figma/bmw-e46-angel-eyes-1.png", "assets/figma/bmw-e46-angel-eyes-2.png"],
    problem: "Владелец хотел освежить внешний вид классики и добавить характер - штатные белые кольца выглядели уже обыденно и не отражали душу машины",
    work: "Установили двухрежимный оранжевый комплект ангельских глазок. Днём - яркий стильный акцент, ночью - насыщенное оранжевое свечение, которое сразу притягивает взгляд. Работа - 2 часа",
    result: "Машина получила совершенно новое лицо. Такой E46 на парковке не потеряется - узнаваемый, дерзкий и с характером. Именно то, чего хотел клиент",
  },
  {
    title: "Toyota Land Cruiser 200\nЗамена линз на светодиодные",
    images: ["assets/figma/toyota-lc200-1.png", "assets/figma/toyota-lc200-2.png", "assets/figma/toyota-lc200-3.png"],
    problem: "Клиент пришёл с пожелтевшими и помутневшими стёклами фар - оптика выглядела уставшей, штатный свет едва освещал дорогу. Для такого автомобиля это было совсем не солидно",
    work: "Заменили линзы на современные светодиодные - свет стал ярким, белым и собранным. Параллельно отреставрировали стёкла фар: убрали пожелтение, помутнения и мелкие царапины. Работа - 5 часов",
    result: "Фары выглядят как новые, а светят как будто машина только что с завода. Чёткая граница светотени, никакого слепящего встречных.",
  },
  {
    title: "Range Rover Sport (L320)\nУстановка Bi-LED модулей",
    images: ["assets/figma/case-4-1.png", "assets/figma/case-4-2.png", "assets/figma/case-4-3.png"],
    problem: "Владелец давно хотел апгрейд - штатный ксенон уже не устраивал ни по яркости, ни по внешнему виду. Хотелось современного света без переплаты за новую оптику",
    work: "Установили Bi-LED модули и выставили световую границу на стенде по ГОСТу. Каждый градус угла - выверен точно. Работа - 5 часов",
    result: "Яркий современный свет, который не слепит встречных. Апгрейд оптики обошёлся в разы дешевле замены фар",
  },
  {
    title: "Volkswagen Passat CC B7\nУстановка линз + Настройка светового пучка",
    images: ["assets/figma/case-5-1.png", "assets/figma/case-5-2.png", "assets/figma/case-5-3.png"],
    problem: "Клиент давно откладывал визит, но после очередной ночной поездки решился - штатный свет не вытягивал трассу, ближний был слабым и неравномерным",
    work: "Установили новые линзы, после чего настроили световой пучок на профессиональном стенде. Угол и дальность выставлены точно. Работа - 4 часа",
    result: "Трасса теперь освещается уверенно и равномерно. Водитель наконец получил тот свет, которого давно не хватало - без слепящего встречных и нареканий на техосмотре",
  },
  {
    title: "Mercedes-Benz GLE (W167)\nУстранение запотевания фары",
    images: ["assets/figma/case-2-2.png", "assets/figma/case-2-1.png"],
    problem: "Клиент заметил, что внутри фары скапливается влага - особенно по утрам. Запотевание портило внешний вид и со временем могло навредить оптике изнутри",
    work: "Вскрыли фару, устранили причину попадания влаги, почистили и просушили оптику изнутри. Восстановили герметичность корпуса. Работа - 3 часа",
    result: "Фара чистая, сухая, без следов влаги. Оптика снова выглядит как новая. Клиент уехал довольный - проблема решена без замены фары",
  },
  {
    title: "Mercedes-Benz S-Class W222\nУстранение запотевания фар",
    images: ["assets/figma/case-7-1.png", "assets/figma/case-7-2.png"],
    problem: "Внутри обеих фар скопилась влага - на стёклах были хорошо видны подтёки и конденсат. Для автомобиля такого класса это недопустимо, и клиент хотел решить проблему раз и навсегда",
    work: "Демонтировали фары, полностью разобрали, просушили изнутри и устранили все точки попадания влаги. Восстановили герметичность корпуса и вернули всё на место. Работа - 4 часа",
    result: "Фары абсолютно чистые - ни капли влаги, ни следа конденсата. S-класс снова выглядит так, как и должен выглядеть автомобиль этого уровня",
  },
  {
    title: "Honda Fit\nРеставрация стёкол + Установка светодиодных линз",
    images: ["assets/figma/honda-fit-restoration-1.png", "assets/figma/honda-fit-restoration-2.png"],
    problem: "Небольшая машина, но владелец подходит к ней серьёзно - стёкла фар помутнели от времени, а штатная оптика давала слабый рассеянный свет. Хотелось и вернуть внешний вид, и реально улучшить освещение дороги",
    work: "Отреставрировали стёкла - убрали помутнения, царапины и желтизну до идеального состояния. Следом установили светодиодные линзы, которые кардинально изменили качество света. Работа - 4 часа",
    result: "Маленькая Honda засветила по-взрослому. Стёкла прозрачные, свет яркий и чёткий. Результат такой, что владелец сам не ожидал - говорит, будто другая машина",
  },
];

function setupCustomCursor() {
  if (!customCursor || !window.matchMedia("(pointer: fine)").matches) return;

  const nativeCursorSelector = "a, button, [role='button'], input, textarea, select, label, summary";
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.14;
    cursorY += (mouseY - cursorY) * 0.14;
    customCursor.style.left = `${cursorX}px`;
    customCursor.style.top = `${cursorY}px`;
    requestAnimationFrame(renderCursor);
  }

  function syncNativeCursor(target) {
    const element = target instanceof Element ? target : null;
    customCursor.classList.toggle("is-native", Boolean(element?.closest(nativeCursorSelector)));
  }

  function updateCursor(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    customCursor.classList.add("is-visible");
    syncNativeCursor(event.target);
  }

  window.addEventListener("mousemove", updateCursor);
  mapShell?.addEventListener("mousemove", updateCursor);
  mapShell?.addEventListener("mouseenter", () => {
    document.body.classList.add("map-cursor-active");
    customCursor.classList.remove("is-visible");
  });
  mapShell?.addEventListener("mouseleave", () => {
    document.body.classList.remove("map-cursor-active");
    customCursor.classList.remove("is-clicking");
  });

  window.addEventListener("mousedown", () => customCursor.classList.add("is-clicking"));
  window.addEventListener("mouseup", () => customCursor.classList.remove("is-clicking"));
  window.addEventListener("mouseleave", () => customCursor.classList.remove("is-visible"));
  window.addEventListener("mouseenter", () => customCursor.classList.add("is-visible"));

  renderCursor();
}

setupCustomCursor();

function syncHeaderTone() {
  if (!header || !hero) return;
  const headerMidline = window.scrollY + header.offsetTop + header.offsetHeight / 2;
  const heroBottom = hero.offsetTop + hero.offsetHeight;
  header.classList.toggle("is-past-hero", headerMidline >= heroBottom);
}

syncHeaderTone();
window.addEventListener("scroll", syncHeaderTone, { passive: true });
window.addEventListener("resize", syncHeaderTone);

function setMenuOpen(isOpen) {
  header?.classList.toggle("open", isOpen);
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  menuToggle?.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
}
setMenuOpen(false);
menuToggle?.addEventListener("click", () => setMenuOpen(!header.classList.contains("open")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header?.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle?.focus();
  }
});

document.querySelectorAll(".top-nav a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.querySelectorAll(".service-card").forEach((card) => {
  const button = card.querySelector(".service-toggle");
  const details = card.querySelector(".service-details");
  if (!button || !details) return;

  button.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    details.setAttribute("aria-hidden", String(!isOpen));
    button.textContent = isOpen ? "Скрыть" : "Подробнее";
  });
});

function renderPortfolioCase(caseIndex, imageIndex = 0) {
  activePortfolioCase = (caseIndex + portfolioCases.length) % portfolioCases.length;
  const caseData = portfolioCases[activePortfolioCase];
  const images = caseData.images?.length ? caseData.images : [];
  if (!images.length) return;

  activePortfolioImage = (imageIndex + images.length) % images.length;
  const imageSrc = images[activePortfolioImage];
  const imageAlt = `${caseData.title.replace(/\n/g, " - ")}. Фото ${activePortfolioImage + 1}`;

  if (portfolioTitle) portfolioTitle.textContent = caseData.title;
  if (portfolioProblem) portfolioProblem.textContent = caseData.problem;
  if (portfolioWork) portfolioWork.textContent = caseData.work;
  if (portfolioResult) portfolioResult.textContent = caseData.result;
  if (portfolioCurrent) portfolioCurrent.textContent = String(activePortfolioCase + 1).padStart(2, "0");
  if (portfolioTotal) portfolioTotal.textContent = String(portfolioCases.length).padStart(2, "0");
  if (portfolioImage) {
    portfolioImage.src = imageSrc;
    portfolioImage.alt = imageAlt;
  }

  if (lightboxTitle) lightboxTitle.textContent = caseData.title;
  if (lightboxProblem) lightboxProblem.textContent = caseData.problem;
  if (lightboxWork) lightboxWork.textContent = caseData.work;
  if (lightboxResult) lightboxResult.textContent = caseData.result;
  if (lightboxImage) {
    lightboxImage.src = imageSrc;
    lightboxImage.alt = imageAlt;
  }

  portfolioShowcase?.classList.toggle("has-single-image", images.length <= 1);
  lightbox?.classList.toggle("has-single-image", images.length <= 1);
  photoModal?.classList.toggle("has-single-image", images.length <= 1);
  if (photoModal?.classList.contains("open")) syncPhotoModalImage();
  applyTypography(portfolioShowcase);
  applyTypography(lightbox);
}

renderPortfolioCase(0);

if (portfolioImage) {
  portfolioImage.tabIndex = 0;
  portfolioImage.setAttribute("role", "button");
  portfolioImage.setAttribute("aria-label", "Открыть фото работы");
}

document.querySelectorAll(".work-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    if (!lightbox) return;
    renderPortfolioCase(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("case-modal-open");
  });
});

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("case-modal-open");
  lightboxImage.src = "";
}

function syncPhotoModalImage() {
  if (!photoModalImage) return;
  const caseData = portfolioCases[activePortfolioCase];
  const images = caseData?.images?.length ? caseData.images : [];
  if (!images.length) return;

  const imageSrc = images[activePortfolioImage];
  photoModalImage.src = imageSrc;
  photoModalImage.alt = `${caseData.title.replace(/\n/g, " - ")}. Фото ${activePortfolioImage + 1}`;
}

function closePhotoModal() {
  if (!photoModal || !photoModalImage) return;
  photoModal.classList.remove("open");
  photoModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("case-modal-open");
  photoModalImage.src = "";
}

function openPortfolioPhotoModal() {
  if (!photoModal || !photoModalImage) return;
  syncPhotoModalImage();
  photoModal.classList.add("open");
  photoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("case-modal-open");
}

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage - 1));
lightboxNext?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage + 1));
photoModalClose?.addEventListener("click", closePhotoModal);
photoModalPrev?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage - 1));
photoModalNext?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage + 1));
portfolioPrev?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase - 1));
portfolioNext?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase + 1));
portfolioPhotoPrev?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage - 1));
portfolioPhotoNext?.addEventListener("click", () => renderPortfolioCase(activePortfolioCase, activePortfolioImage + 1));
portfolioImage?.addEventListener("click", openPortfolioPhotoModal);
portfolioImage?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openPortfolioPhotoModal();
  }
});
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
photoModal?.addEventListener("click", (event) => {
  if (event.target === photoModal) closePhotoModal();
});

document.addEventListener("keydown", (event) => {
  const isPhotoModalOpen = photoModal?.classList.contains("open");
  const isCaseModalOpen = lightbox?.classList.contains("open");

  if (event.key === "Escape") {
    closeLightbox();
    closePhotoModal();
    closeQuizModal();
  } else if (isPhotoModalOpen && event.key === "ArrowLeft") {
    renderPortfolioCase(activePortfolioCase, activePortfolioImage - 1);
  } else if (isPhotoModalOpen && event.key === "ArrowRight") {
    renderPortfolioCase(activePortfolioCase, activePortfolioImage + 1);
  } else if (isCaseModalOpen && event.key === "ArrowLeft") {
    renderPortfolioCase(activePortfolioCase, activePortfolioImage - 1);
  } else if (isCaseModalOpen && event.key === "ArrowRight") {
    renderPortfolioCase(activePortfolioCase, activePortfolioImage + 1);
  }
});

function getMoscowMinutes() {
  const parts = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);
  return hour * 60 + minute;
}

function updateMapOpenStatus() {
  const status = document.querySelector("[data-open-status]");
  const statusText = document.querySelector("[data-open-status-text]");
  if (!status || !statusText) return;

  const minutes = getMoscowMinutes();
  const isOpen = minutes >= 9 * 60 && minutes < 21 * 60;

  status.classList.toggle("is-open", isOpen);
  status.classList.toggle("is-closed", !isOpen);
  statusText.textContent = isOpen ? "Сейчас открыто" : "Сейчас закрыто";
}

updateMapOpenStatus();
window.setInterval(updateMapOpenStatus, 60 * 1000);

function formatRuPhone(value) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const code = digits.slice(1, 4);
  const first = digits.slice(4, 7);
  const second = digits.slice(7, 9);
  const third = digits.slice(9, 11);

  let formatted = "+7";
  if (code) formatted += ` (${code}`;
  if (code.length === 3) formatted += ")";
  if (first) formatted += ` ${first}`;
  if (second) formatted += `-${second}`;
  if (third) formatted += `-${third}`;
  return formatted.length > 3 ? formatted : "+7 ";
}

function showQuizNotice(message = "Заполнены не все поля") {
  let notice = document.querySelector(".quiz-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.className = "quiz-notice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    document.body.append(notice);
  }

  notice.textContent = protectShortWords(message);
  notice.classList.add("is-visible");
  window.clearTimeout(quizNoticeTimer);
  quizNoticeTimer = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2600);
}

function initQuiz(form, shellSelector = null) {
  if (!form) return;

  const shell = shellSelector ? form.closest(shellSelector) : null;
  const steps = [...form.querySelectorAll(".quiz-step")];
  const progressItems = [...form.querySelectorAll(".progress span")];
  const stepCounter = form.querySelector("[data-quiz-step]");
  const phoneInput = form.querySelector('input[name="phone"]');
  const yearInput = form.querySelector('input[name="year"]');
  const yearToggle = form.querySelector(".year-toggle");
  const yearMenu = form.querySelector(".year-menu");
  let currentStep = 1;

  function positionFloatingMenu(field, menu, maxHeight = 220) {
    if (!field || !menu) return;
    const rect = field.getBoundingClientRect();
    const menuHeight = Math.min(maxHeight, menu.scrollHeight || maxHeight);
    const spaceBelow = window.innerHeight - rect.bottom;
    field.classList.toggle("is-open-up", spaceBelow < menuHeight + 16 && rect.top > menuHeight + 16);
  }

  function closeCustomSelects(except = null) {
    form.querySelectorAll(".quiz-select.is-customized").forEach((field) => {
      if (field === except) return;
      field.classList.remove("is-open", "is-open-up");
      field.querySelector(".custom-select-menu")?.setAttribute("hidden", "");
    });
  }

  function updateCustomSelectLabel(select) {
    const field = select.closest(".quiz-select");
    const label = field?.querySelector(".custom-select-button span");
    const selectedOption = select.options[select.selectedIndex];
    if (label && selectedOption) label.textContent = protectShortWords(selectedOption.textContent);
    field?.classList.toggle("has-value", Boolean(select.value));
    field?.querySelectorAll(".custom-select-menu button").forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.value === select.value);
    });
  }

  form.querySelectorAll(".quiz-select select").forEach((select) => {
    const field = select.closest(".quiz-select");
    if (!field || field.classList.contains("is-customized")) return;

    field.classList.add("is-customized");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "custom-select-button";
    button.innerHTML = "<span></span>";

    const menu = document.createElement("div");
    menu.className = "custom-select-menu";
    menu.hidden = true;

    [...select.options].forEach((option) => {
      const item = document.createElement("button");
      item.type = "button";
      item.dataset.value = option.value;
      item.textContent = protectShortWords(option.textContent);
      item.addEventListener("click", () => {
        select.value = option.value;
        updateCustomSelectLabel(select);
        field.classList.remove("is-invalid", "is-open", "is-open-up");
        menu.hidden = true;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      menu.append(item);
    });

    select.insertAdjacentElement("afterend", button);
    button.insertAdjacentElement("afterend", menu);
    updateCustomSelectLabel(select);

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      closeCustomSelects(field);
      if (yearMenu) yearMenu.hidden = true;
      yearInput?.closest(".year-picker")?.classList.remove("is-open-up");
      const shouldOpen = menu.hidden;
      menu.hidden = !shouldOpen;
      field.classList.toggle("is-open", shouldOpen);
      if (shouldOpen) positionFloatingMenu(field, menu, form.classList.contains("big-quiz") ? 240 : 210);
    });
  });

  if (yearMenu && yearInput && !yearMenu.children.length) {
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 1850; year -= 1) {
      const item = document.createElement("button");
      item.type = "button";
      item.textContent = String(year);
      item.addEventListener("click", () => {
        yearInput.value = String(year);
        yearInput.closest(".quiz-field")?.classList.remove("is-invalid");
        yearInput.closest(".year-picker")?.classList.remove("is-open-up");
        yearMenu.hidden = true;
      });
      yearMenu.append(item);
    }
  }

  yearToggle?.addEventListener("click", () => {
    if (!yearMenu) return;
    closeCustomSelects();
    const shouldOpen = yearMenu.hidden;
    yearMenu.hidden = !shouldOpen;
    if (shouldOpen) positionFloatingMenu(yearInput.closest(".year-picker"), yearMenu, form.classList.contains("big-quiz") ? 240 : 220);
  });

  document.addEventListener("click", (event) => {
    closeCustomSelects();
    if (!yearMenu || !yearToggle || !yearInput) return;
    if (event.target === yearToggle || event.target === yearInput || yearMenu.contains(event.target)) return;
    yearInput.closest(".year-picker")?.classList.remove("is-open-up");
    yearMenu.hidden = true;
  });

  yearInput?.addEventListener("input", () => {
    yearInput.value = yearInput.value.replace(/\D/g, "").slice(0, 4);
  });

  phoneInput?.addEventListener("focus", () => {
    if (!phoneInput.value.trim()) phoneInput.value = "+7 ";
  });

  phoneInput?.addEventListener("input", () => {
    phoneInput.value = formatRuPhone(phoneInput.value);
  });

  phoneInput?.addEventListener("keydown", (event) => {
    if ((event.key === "Backspace" || event.key === "Delete") && phoneInput.selectionStart <= 3) {
      event.preventDefault();
    }
  });

  function setStep(nextStep) {
    currentStep = Math.max(1, Math.min(4, nextStep));
    form.classList.remove("is-success");
    shell?.classList.remove("is-success");
    if (yearMenu) yearMenu.hidden = true;
    steps.forEach((step) => {
      step.classList.toggle("is-active", step.dataset.step === String(currentStep));
    });
    progressItems.forEach((item, index) => {
      item.classList.toggle("is-active", index + 1 === currentStep);
    });
    if (stepCounter) stepCounter.textContent = String(currentStep).padStart(2, "0");
  }

  function isFieldFilled(field) {
    const value = field.value.trim();
    if (field.name === "phone") return field.value.replace(/\D/g, "").length === 11;
    if (field.name === "year") return /^\d{4}$/.test(value) && Number(value) >= 1850 && Number(value) <= new Date().getFullYear();
    return Boolean(value);
  }

  function validateStep() {
    const activeStep = steps.find((step) => step.dataset.step === String(currentStep));
    if (!activeStep) return true;

    let isValid = true;
    activeStep.querySelectorAll(".is-invalid").forEach((item) => item.classList.remove("is-invalid"));

    activeStep.querySelectorAll(".mini-options, .quiz-options").forEach((group) => {
      if (!group.querySelector("[data-option]")) return;
      const hasSelected = Boolean(group.querySelector("[data-option].selected"));
      group.classList.toggle("is-invalid", !hasSelected);
      if (!hasSelected) isValid = false;
    });

    activeStep.querySelectorAll("input, select, textarea").forEach((field) => {
      const fieldShell = field.closest(".quiz-field") || field;
      const filled = isFieldFilled(field);
      fieldShell.classList.toggle("is-invalid", !filled);
      if (!filled) isValid = false;
    });

    return isValid;
  }

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    ["input", "change"].forEach((eventName) => {
      field.addEventListener(eventName, () => {
        if (!isFieldFilled(field)) return;
        (field.closest(".quiz-field") || field).classList.remove("is-invalid");
      });
    });
  });

  form.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.closest(".mini-options, .quiz-options");
      group?.querySelectorAll("[data-option]").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      group?.classList.remove("is-invalid");
    });
  });

  form.querySelectorAll(".quiz-next-btn, .big-quiz-next").forEach((button) => {
    button.addEventListener("click", () => {
      if (!validateStep()) {
        showQuizNotice();
        return;
      }
      setStep(currentStep + 1);
    });
  });

  form.querySelectorAll(".quiz-prev-btn").forEach((button) => {
    button.addEventListener("click", () => setStep(currentStep - 1));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateStep()) {
      showQuizNotice();
      return;
    }
    form.classList.add("is-success");
    shell?.classList.add("is-success");
    if (yearMenu) yearMenu.hidden = true;
    steps.forEach((step) => {
      step.classList.toggle("is-active", step.dataset.step === "success");
    });
    progressItems.forEach((item) => item.classList.add("is-active"));
    if (stepCounter) stepCounter.textContent = "04";
  });

  function reset() {
    form.reset();
    if (phoneInput) phoneInput.value = "+7 ";
    form.querySelectorAll(".quiz-select.is-customized select").forEach(updateCustomSelectLabel);
    form.querySelectorAll("[data-option]").forEach((button) => button.classList.remove("selected"));
    form.querySelectorAll(".is-invalid").forEach((item) => item.classList.remove("is-invalid"));
    setStep(1);
  }

  setStep(1);
  return { reset, setStep };
}

initQuiz(document.querySelector(".hero-quiz"), ".mini-quiz");

function setupQuizModal(sourceQuizBlock) {
  if (!quizModal || !quizModalContent || !sourceQuizBlock) return;

  const modalQuizBlock = sourceQuizBlock.cloneNode(true);
  modalQuizBlock.removeAttribute("id");
  modalQuizBlock.classList.add("quiz-block-modal");

  const modalTitle = modalQuizBlock.querySelector("h2");
  if (modalTitle) modalTitle.id = "quiz-modal-title";

  quizModalContent.replaceChildren(modalQuizBlock);
  modalQuizController = initQuiz(modalQuizBlock.querySelector(".big-quiz"), ".quiz-block-modal");

  document.querySelectorAll('a[href="#quiz"]').forEach((link) => {
    if (!link.textContent.toLowerCase().includes("рассчитать стоимость")) return;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openQuizModal();
    });
  });
}

function openQuizModal() {
  if (!quizModal) return;
  modalQuizController?.reset();
  quizModal.classList.add("is-open");
  quizModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("quiz-modal-open");
  quizModalClose?.focus();
}

function closeQuizModal() {
  if (!quizModal) return;
  quizModal.classList.remove("is-open");
  quizModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("quiz-modal-open");
}

quizModal?.querySelectorAll("[data-quiz-modal-close]").forEach((button) => {
  button.addEventListener("click", closeQuizModal);
});

const mainQuizBlock = document.querySelector("section.quiz-block");
setupQuizModal(mainQuizBlock);
initQuiz(mainQuizBlock?.querySelector(".big-quiz"), ".quiz-block");

function initCookieBanner() {
  let isAccepted = false;

  try {
    isAccepted = localStorage.getItem(COOKIE_STORAGE_KEY) === "true";
  } catch (error) {
    isAccepted = false;
  }

  if (isAccepted || document.querySelector(".cookie-banner")) return;

  const banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.innerHTML = `
    <p>
      Демонстрационный сайт. Выбор этой плашки сохраняется в браузере.
      Аналитика и отправка заявок не подключены.
      <a href="privacy-policy.html">Подробнее</a>
    </p>
    <button class="btn btn-dark" type="button">Принять</button>
  `;

  document.body.appendChild(banner);

  requestAnimationFrame(() => {
    banner.classList.add("is-visible");
  });

  banner.querySelector("button")?.addEventListener("click", () => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, "true");
    } catch (error) {
      // Если localStorage недоступен, просто скрываем плашку на текущей странице.
    }

    banner.classList.remove("is-visible");
    window.setTimeout(() => banner.remove(), 320);
  });
}

initCookieBanner();

function initHeroMedia() {
  const media = document.querySelector("[data-hero-media]");
  if (!media) return;

  const image = media.querySelector(".hero-photo");
  const video = media.querySelector(".hero-video");
  const mp4Source = media.dataset.videoMp4;
  const webmSource = media.dataset.videoWebm;
  if (!image || !video || (!mp4Source && !webmSource)) return;

  let isVideoLoading = false;

  function startVideoLoading() {
    if (isVideoLoading) return;
    isVideoLoading = true;

    video.innerHTML = "";

    if (mp4Source) {
      const mp4 = document.createElement("source");
      mp4.src = mp4Source;
      mp4.type = "video/mp4";
      video.appendChild(mp4);
    }

    if (webmSource) {
      const webm = document.createElement("source");
      webm.src = webmSource;
      webm.type = "video/webm";
      video.appendChild(webm);
    }

    video.load();
  }

  video.addEventListener(
    "canplaythrough",
    () => {
      video.play().catch(() => {});
      media.classList.add("is-video-ready");
      media.closest(".hero")?.classList.add("is-video-loaded");
    },
    { once: true }
  );

  video.addEventListener(
    "error",
    () => {
      media.classList.remove("is-video-ready");
      media.closest(".hero")?.classList.remove("is-video-loaded");
    },
    { once: true }
  );

  if (image.complete && image.naturalWidth > 0) {
    startVideoLoading();
  } else {
    image.addEventListener("load", startVideoLoading, { once: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroMedia, { once: true });
} else {
  initHeroMedia();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => applyTypography(document.body), { once: true });
} else {
  applyTypography(document.body);
}
