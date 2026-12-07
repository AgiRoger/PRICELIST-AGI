"use client";

import { useEffect } from "react";

// Port of the original vanilla scripts (js/core + js/components/navbar-dropdown.js +
// js/pages/{pricing,faq,contact}.js). Each block no-ops when its markup is absent,
// so this one component covers every page.
export default function Scripts({ lang }: { lang: "id" | "en" }) {
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    const cleanups: Array<() => void> = [];

    // ------------------------------------------
    // 1. Theme Controller (js/core/theme.js)
    // ------------------------------------------
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    const headerLogo = document.getElementById("header-logo-img");
    const footerLogo = document.getElementById("footer-logo-img");

    const LIGHT_LOGO = "/assets/logo/argr-logo-dark.png";
    const DARK_LOGO = "/assets/logo/argr-logo-light.png";

    const applyTheme = (theme: string) => {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("argr-theme", theme);
      if (headerLogo)
        headerLogo.setAttribute(
          "src",
          theme === "light" ? LIGHT_LOGO : DARK_LOGO,
        );
      if (footerLogo)
        footerLogo.setAttribute(
          "src",
          theme === "light" ? LIGHT_LOGO : DARK_LOGO,
        );
    };

    const savedTheme = localStorage.getItem("argr-theme");
    applyTheme(
      savedTheme ||
        (window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"),
    );

    const handleThemeToggle = () => {
      const activeTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = activeTheme === "light" ? "dark" : "light";
      document.body.classList.add("theme-transitioning");
      applyTheme(newTheme);
      setTimeout(
        () => document.body.classList.remove("theme-transitioning"),
        600,
      );
    };
    themeToggleBtn?.addEventListener("click", handleThemeToggle);
    cleanups.push(() =>
      themeToggleBtn?.removeEventListener("click", handleThemeToggle),
    );

    // ------------------------------------------
    // 2. Navbar: support dropdown + mobile menu (js/components/navbar-dropdown.js)
    // ------------------------------------------
    const header = document.querySelector(".brand-header");
    const dropdown = document.querySelector("[data-argr-dropdown]");
    const menuBtn = document.getElementById("argr-menu-btn");

    let dropdownApi: {
      isOpen: () => boolean;
      close: (restore?: boolean) => void;
    } | null = null;

    if (dropdown) {
      const trigger = dropdown.querySelector(
        ".argr-nav-dropdown__trigger",
      ) as HTMLElement;
      const items = Array.from(
        dropdown.querySelectorAll<HTMLElement>(".argr-nav-dropdown__item"),
      );
      const isOpen = () => dropdown.classList.contains("is-open");
      const open = () => {
        dropdown.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      };
      const close = (restoreFocus = false) => {
        dropdown.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        if (restoreFocus) trigger.focus();
      };

      let lastHoverOpen = 0;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const onEnter = () => {
          lastHoverOpen = Date.now();
          open();
        };
        dropdown.addEventListener("mouseenter", onEnter);
        dropdown.addEventListener("mouseleave", () => close());
        cleanups.push(() =>
          dropdown.removeEventListener("mouseenter", onEnter),
        );
      }

      const onTriggerClick = (e: MouseEvent) => {
        e.stopPropagation();
        if (!isOpen()) return open();
        // opened by a hover-tap on hybrid devices: stay open instead of double-toggling
        if (Date.now() - lastHoverOpen >= 300) close(true);
      };
      trigger.addEventListener("click", onTriggerClick);
      cleanups.push(() => trigger.removeEventListener("click", onTriggerClick));

      const onItemClick = (e: MouseEvent) => {
        const item = e.currentTarget as HTMLElement;
        if (item.getAttribute("href") === "#") e.preventDefault();
        close();
      };
      items.forEach((item) => item.addEventListener("click", onItemClick));
      cleanups.push(() =>
        items.forEach((item) => item.removeEventListener("click", onItemClick)),
      );

      dropdownApi = { isOpen, close };
    }

    const menuOpen = () => !!header?.classList.contains("argr-nav-open");
    const toggleMenu = (openState: boolean) => {
      if (!header || !menuBtn) return;
      header.classList.toggle("argr-nav-open", openState);
      menuBtn.setAttribute("aria-expanded", openState ? "true" : "false");
    };

    const onMenuBtnClick = (e: MouseEvent) => {
      e.stopPropagation();
      toggleMenu(!menuOpen());
    };
    const navLinks = Array.from(
      document.querySelectorAll<HTMLElement>(".brand-header .header-nav a"),
    );
    const onNavLinkClick = () => toggleMenu(false);
    menuBtn?.addEventListener("click", onMenuBtnClick);
    navLinks.forEach((link) => link.addEventListener("click", onNavLinkClick));
    cleanups.push(() => {
      menuBtn?.removeEventListener("click", onMenuBtnClick);
      navLinks.forEach((link) =>
        link.removeEventListener("click", onNavLinkClick),
      );
    });

    const onDocumentClick = (e: MouseEvent) => {
      if (dropdown && !dropdown.contains(e.target as Node))
        dropdownApi?.close();
      if (header && !header.contains(e.target as Node)) toggleMenu(false);
    };
    const onDocumentKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menuOpen()) return toggleMenu(false);
        dropdownApi?.close(true);
        return;
      }
      if (dropdownApi?.isOpen() && e.key === "ArrowDown") {
        e.preventDefault();
        (
          dropdown?.querySelector(
            ".argr-nav-dropdown__item",
          ) as HTMLElement | null
        )?.focus();
      }
    };
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onDocumentKeyDown);
    cleanups.push(() => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onDocumentKeyDown);
    });

    // ------------------------------------------
    // 3. Scroll reveals + card spotlight (js/pages/pricing.js)
    // ------------------------------------------
    const revealElements = [
      ".pricing-hero",
      ".pricing-grid",
      ".custom-solution-section",
      ".price-clarity-section",
    ]
      .map((sel) => document.querySelector(sel))
      .filter((el): el is HTMLElement => el !== null);

    revealElements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition =
        "opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    let revealObserver: IntersectionObserver | undefined;
    const revealTimer = setTimeout(() => {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.unobserve(el);
          });
        },
        { root: null, threshold: 0.05, rootMargin: "0px 0px -50px 0px" },
      );
      revealElements.forEach((el) => revealObserver!.observe(el));
    }, 100);
    cleanups.push(() => {
      clearTimeout(revealTimer);
      revealObserver?.disconnect();
    });

    const onCardMouseMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };
    const spotlightCards = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".card-spotlight, .custom-solution-card",
      ),
    );
    spotlightCards.forEach((card) =>
      card.addEventListener("mousemove", onCardMouseMove),
    );
    cleanups.push(() =>
      spotlightCards.forEach((card) =>
        card.removeEventListener("mousemove", onCardMouseMove),
      ),
    );

    // ------------------------------------------
    // 4. Ambient floating orbs
    // ------------------------------------------
    const floats = document.querySelectorAll<HTMLElement>(
      ".ambient-glows .glow-orb",
    );
    let tick = 0;
    let frame = 0;
    if (floats.length > 0) {
      const animateAmbientGlows = () => {
        tick += 0.005;
        floats.forEach((orb, index) => {
          const offset = index * 1.5;
          orb.style.transform = `translate3d(${Math.cos(tick + offset) * 15}px, ${Math.sin(tick + offset) * 15}px, 0)`;
        });
        frame = requestAnimationFrame(animateAmbientGlows);
      };
      frame = requestAnimationFrame(animateAmbientGlows);
    }
    cleanups.push(() => cancelAnimationFrame(frame));

    // ------------------------------------------
    // 5. FAQ accordion (js/pages/faq.js)
    // ------------------------------------------
    const faqList = document.querySelector("[data-argr-faq-list]");
    if (faqList) {
      const buttons = Array.from(
        faqList.querySelectorAll<HTMLElement>(".argr-faq-item__btn"),
      );
      const onFaqClick = (e: MouseEvent) => {
        const btn = e.currentTarget as HTMLElement;
        const item = btn.closest(".argr-faq-item");
        const wasOpen = item?.classList.contains("is-open");
        buttons.forEach((other) => {
          other.closest(".argr-faq-item")?.classList.remove("is-open");
          other.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen && item) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      };
      buttons.forEach((btn) => btn.addEventListener("click", onFaqClick));
      cleanups.push(() =>
        buttons.forEach((btn) => btn.removeEventListener("click", onFaqClick)),
      );
    }

    // ------------------------------------------
    // 6. Contact form + region tabs (js/pages/contact.js)
    // ------------------------------------------
    const form = document.querySelector<HTMLElement>(
      "[data-argr-contact-form]",
    );
    const success = document.querySelector<HTMLElement>(
      "[data-argr-contact-success]",
    );
    const onFormSubmit = (e: Event) => {
      e.preventDefault(); // browser already validated
      if (form) form.style.display = "none";
      success?.classList.add("is-visible");
    };
    form?.addEventListener("submit", onFormSubmit);
    cleanups.push(() => form?.removeEventListener("submit", onFormSubmit));

    const tabs = document.querySelector("[data-argr-contact-tabs]");
    if (tabs) {
      const tabList = Array.from(
        tabs.querySelectorAll<HTMLElement>(".argr-contact-tabs__tab"),
      );
      const panels = Array.from(
        tabs.querySelectorAll<HTMLElement>(".argr-contact-tabs__panel"),
      );
      const activateTab = (tab: HTMLElement) => {
        tabList.forEach((item) => {
          const active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", active ? "true" : "false");
          item.tabIndex = active ? 0 : -1;
        });
        panels.forEach((panel) =>
          panel.classList.toggle(
            "is-active",
            panel.id === tab.getAttribute("aria-controls"),
          ),
        );
        tab.focus();
      };
      const onTabClick = (e: MouseEvent) =>
        activateTab(e.currentTarget as HTMLElement);
      const onTabKeyDown = (e: KeyboardEvent) => {
        const tab = e.currentTarget as HTMLElement;
        const index = tabList.indexOf(tab);
        const target =
          e.key === "ArrowRight"
            ? tabList[(index + 1) % tabList.length]
            : e.key === "ArrowLeft"
              ? tabList[(index - 1 + tabList.length) % tabList.length]
              : e.key === "Home"
                ? tabList[0]
                : e.key === "End"
                  ? tabList[tabList.length - 1]
                  : null;
        if (!target) return;
        e.preventDefault();
        activateTab(target);
      };
      tabList.forEach((tab) => {
        tab.addEventListener("click", onTabClick);
        tab.addEventListener("keydown", onTabKeyDown);
      });
      cleanups.push(() =>
        tabList.forEach((tab) => {
          tab.removeEventListener("click", onTabClick);
          tab.removeEventListener("keydown", onTabKeyDown);
        }),
      );
    }

    // ------------------------------------------
    // 7. Logos / contact photos that 404 before React attaches onError
    //    (the original inline handlers ran while the HTML was still parsing)
    // ------------------------------------------
    const broken = (img: HTMLImageElement) =>
      img.complete && img.naturalWidth === 0;
    const revealLogoFallback = (imgId: string, fallbackId: string) => {
      const img = document.getElementById(imgId) as HTMLImageElement | null;
      if (!img || !broken(img)) return;
      img.style.display = "none";
      const fallback = document.getElementById(fallbackId);
      if (fallback) fallback.style.display = "block";
    };
    revealLogoFallback("header-logo-img", "header-logo-fallback");
    revealLogoFallback("footer-logo-img", "footer-logo-fallback");
    document
      .querySelectorAll<HTMLImageElement>(".argr-contact-media img")
      .forEach((img) => {
        if (!broken(img)) return;
        img.style.display = "none";
        img.parentElement?.classList.add("is-empty");
      });

    return () => cleanups.forEach((fn) => fn());
  }, [lang]);

  return null;
}
