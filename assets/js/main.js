(() => {
  "use strict";

  // JS 有効時のみ穏やかなフェードインを有効化（JS無効でも全文閲覧可能）
  document.documentElement.classList.add("js-ready");

  // 1. スクロール時の穏やかなフェードイン
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // 2. Q&A アコーディオン（滑らかな高さアニメーション）
  const accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    const triggers = accordion.querySelectorAll(".faq-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isExpanded));

        if (!isExpanded) {
          panel.hidden = false;
          panel.style.height = "0px";
          panel.style.opacity = "0";
          const targetHeight = panel.scrollHeight;
          requestAnimationFrame(() => {
            panel.style.height = targetHeight + "px";
            panel.style.opacity = "1";
          });
          const onOpenEnd = (e) => {
            if (e.propertyName !== "height") return;
            panel.style.height = "auto";
            panel.removeEventListener("transitionend", onOpenEnd);
          };
          panel.addEventListener("transitionend", onOpenEnd);
        } else {
          panel.style.height = panel.scrollHeight + "px";
          panel.style.opacity = "1";
          requestAnimationFrame(() => {
            panel.style.height = "0px";
            panel.style.opacity = "0";
          });
          const onCloseEnd = (e) => {
            if (e.propertyName !== "height") return;
            panel.hidden = true;
            panel.style.height = "";
            panel.style.opacity = "";
            panel.removeEventListener("transitionend", onCloseEnd);
          };
          panel.addEventListener("transitionend", onCloseEnd);
        }
      });
    });
  }

  // 3. モバイルメニュー開閉
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    const closeNav = () => {
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      siteNav.classList.toggle("is-open", !open);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  // 4. ヘッダーロゴ押下で確実に最上部へ戻る
  const brandLink = document.querySelector(".brand");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  }
})();
