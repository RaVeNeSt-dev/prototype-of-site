/*
 * Общие компоненты сайта IT-компас.
 * Подключение на каждой странице: <script src="js/components.js" defer></script>
 * Контейнеры: <div data-site-header></div> и <div data-site-footer></div>
 */
(() => {
  "use strict";

  const pages = [
    { href: "index.html", label: "Главная" },
    { href: "professions.html", label: "IT-профессии" },
    { href: "handbook.html", label: "Справочник" },
    { href: "quiz.html", label: "Профориентация" }
  ];

  const getCurrentPage = () => {
    const path = window.location.pathname;
    const fileName = path.split("/").filter(Boolean).pop() || "index.html";
    return fileName.toLowerCase();
  };

  const createNavigation = (currentPage, location) => pages.map((page) => {
    const isCurrent = page.href === currentPage;
    return `
      <li class="site-nav__item">
        <a
          class="site-nav__link${isCurrent ? " is-active" : ""}"
          href="${location}${page.href}"
          ${isCurrent ? 'aria-current="page"' : ""}
        >${page.label}</a>
      </li>
    `;
  }).join("");

  const renderHeader = () => {
    const mount = document.querySelector("[data-site-header]");
    if (!mount) return;

    const currentPage = getCurrentPage();
    const location = mount.dataset.basePath || "";

    mount.innerHTML = `
      <header class="site-header">
        <div class="container site-header__inner">
          <a class="site-logo" href="${location}index.html" aria-label="IT-компас — на главную">
            <span class="site-logo__mark" aria-hidden="true">&lt;/&gt;</span>
            <span class="site-logo__text">IT-<span>компас</span></span>
          </a>

          <nav class="site-nav" id="site-navigation" aria-label="Основная навигация">
            <ul class="site-nav__list">
              ${createNavigation(currentPage, location)}
            </ul>
          </nav>

          <div class="site-header__actions">
            <button
              class="site-header__menu-button"
              type="button"
              aria-label="Открыть меню"
              aria-controls="site-navigation"
              aria-expanded="false"
            >
              <span class="site-header__menu-icon" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </header>
    `;

    const menuButton = mount.querySelector(".site-header__menu-button");
    const navigation = mount.querySelector(".site-nav");

    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Открыть меню");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      menuButton.setAttribute("aria-label", isExpanded ? "Открыть меню" : "Закрыть меню");
      navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!mount.contains(event.target)) closeMenu();
    });
  };

  const renderFooter = () => {
    const mount = document.querySelector("[data-site-footer]");
    if (!mount) return;

    const location = mount.dataset.basePath || "";

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container site-footer__inner">
          <div class="site-footer__brand">
            <a class="site-logo" href="${location}index.html" aria-label="IT-компас — на главную">
              <span class="site-logo__mark" aria-hidden="true">&lt;/&gt;</span>
              <span class="site-logo__text">IT-<span>компас</span></span>
            </a>
            <p class="site-footer__description">
              Учебный справочник, который помогает разобраться в основах информатики
              и узнать больше о мире IT-профессий.
            </p>
          </div>

          <div class="site-footer__column">
            <h2 class="site-footer__heading">Разделы сайта</h2>
            <ul class="site-footer__links">
              ${pages.map((page) => `
                <li><a class="site-footer__link" href="${location}${page.href}">${page.label}</a></li>
              `).join("")}
            </ul>
          </div>

          <div class="site-footer__column">
            <h2 class="site-footer__heading">О проекте</h2>
            <p class="site-footer__description">
              Учебный проект в рамках дисциплины «Обучение служением» СтГАУ.
            </p>
          </div>
        </div>
        <div class="site-footer__bottom">
          <div class="container site-footer__bottom-inner">
            <span>© <span data-current-year></span> IT-компас</span>
            <span>Учись. Исследуй. Выбирай своё направление.</span>
          </div>
        </div>
      </footer>
    `;

    const year = mount.querySelector("[data-current-year]");
    if (year) year.textContent = new Date().getFullYear();
  };

  const init = () => {
    renderHeader();
    renderFooter();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
