"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type EventName = "Call Tap" | "Service Request";

export function trackEvent(name: EventName) {
  const browser = window as Window & { plausible?: (event: EventName) => void };
  browser.plausible?.(name);
}

const analyticsScript = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL;
const analyticsEnabled = analyticsScript?.startsWith("https://plausible.io/js/");

export function SiteEnhancements() {
  const pathname = usePathname();

  useEffect(() => {
    if (!analyticsEnabled) return;
    function handleClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) {
        trackEvent("Call Tap");
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("has-arrived");
          observer.unobserve(target);
        }
      });
    });

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return analyticsEnabled ? (
    <>
      <Script id="plausible-queue" strategy="afterInteractive">
        {`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};window.plausible.init=window.plausible.init||function(i){window.plausible.o=i||{}};window.plausible.init();`}
      </Script>
      <Script src={analyticsScript} strategy="afterInteractive" />
    </>
  ) : null;
}
