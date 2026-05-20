import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function registerGsap() {
  if (registered) return;
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function motionDuration(seconds: number): number {
  return prefersReducedMotion() ? 0 : seconds;
}

export function runIfMotion(fn: () => void) {
  if (!prefersReducedMotion()) fn();
}

export function killLandingScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => {
    if (st.vars.id === "landing-preview") st.kill();
  });
}

export type LandingPreviewMotionCleanup = () => void;

/** Scroll dramático + tilt 3D al mover el mouse sobre la card. */
export function setupLandingPreviewMotion(
  container: HTMLElement,
  scrollLayer: HTMLElement,
  tiltLayer: HTMLElement,
  shineLayer?: HTMLElement | null
): LandingPreviewMotionCleanup | void {
  if (prefersReducedMotion()) {
    gsap.set(scrollLayer, { clearProps: "transform" });
    gsap.set(tiltLayer, { clearProps: "transform" });
    if (shineLayer) gsap.set(shineLayer, { opacity: 0 });
    return;
  }

  gsap.set(scrollLayer, {
    transformPerspective: 1600,
    transformOrigin: "50% 35%",
    force3D: true,
    rotateX: 38,
    scale: 0.72,
    y: 160,
    z: -80,
  });

  gsap.set(tiltLayer, {
    transformStyle: "preserve-3d",
    force3D: true,
    rotateX: 0,
    rotateY: 0,
  });

  if (shineLayer) {
    gsap.set(shineLayer, { opacity: 0, xPercent: 50, yPercent: 50 });
  }

  const scrollTween = gsap.to(scrollLayer, {
    rotateX: -4,
    scale: 1.04,
    y: -24,
    z: 20,
    ease: "none",
    scrollTrigger: {
      id: "landing-preview",
      trigger: container,
      start: "top 90%",
      end: "center 35%",
      scrub: 0.4,
      invalidateOnRefresh: true,
    },
  });

  const tiltTo = {
    rotateX: gsap.quickTo(tiltLayer, "rotateX", { duration: 0.35, ease: "power3.out" }),
    rotateY: gsap.quickTo(tiltLayer, "rotateY", { duration: 0.35, ease: "power3.out" }),
  };
  const scaleTo = gsap.quickTo(scrollLayer, "scale", { duration: 0.4, ease: "power2.out" });
  const zTo = gsap.quickTo(scrollLayer, "z", { duration: 0.4, ease: "power2.out" });

  let scrollScale = 0.72;
  let scrollZ = -80;

  scrollTween.eventCallback("onUpdate", () => {
    scrollScale = gsap.getProperty(scrollLayer, "scale") as number;
    scrollZ = gsap.getProperty(scrollLayer, "z") as number;
  });

  const onMove = (e: PointerEvent) => {
    const rect = scrollLayer.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n * 2.2));

    tiltTo.rotateY(clamp(x) * 22);
    tiltTo.rotateX(-clamp(y) * 16);
    scaleTo(scrollScale + 0.06);
    zTo(48);

    if (shineLayer) {
      gsap.to(shineLayer, {
        opacity: 0.55,
        x: (x + 0.5) * 100 - 50,
        y: (y + 0.5) * 100 - 50,
        duration: 0.25,
        ease: "power2.out",
      });
    }
  };

  const onEnter = () => {
    scrollLayer.classList.add("preview-card--hover");
  };

  const onLeave = () => {
    scrollLayer.classList.remove("preview-card--hover");
    tiltTo.rotateX(0);
    tiltTo.rotateY(0);
    scaleTo(scrollScale);
    zTo(scrollZ);
    if (shineLayer) {
      gsap.to(shineLayer, { opacity: 0, duration: 0.35, ease: "power2.out" });
    }
  };

  scrollLayer.addEventListener("pointerenter", onEnter);
  scrollLayer.addEventListener("pointerleave", onLeave);
  scrollLayer.addEventListener("pointermove", onMove);

  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    scrollLayer.removeEventListener("pointerenter", onEnter);
    scrollLayer.removeEventListener("pointerleave", onLeave);
    scrollLayer.removeEventListener("pointermove", onMove);
    scrollTween.scrollTrigger?.kill();
    scrollTween.kill();
  };
}

/** @deprecated Usar setupLandingPreviewMotion */
export function landingPreviewScroll(
  container: Element | null,
  card: Element | null
): ScrollTrigger | void {
  if (!container || !card || !(container instanceof HTMLElement) || !(card instanceof HTMLElement)) {
    return;
  }
  setupLandingPreviewMotion(container, card, card);
}

export function refreshLandingScroll() {
  ScrollTrigger.refresh();
}

export function fadeInUp(
  targets: gsap.TweenTarget,
  options?: { duration?: number; delay?: number; y?: number }
) {
  const duration = motionDuration(options?.duration ?? 0.45);
  return gsap.fromTo(
    targets,
    { opacity: 0, y: options?.y ?? 16 },
    { opacity: 1, y: 0, duration, delay: options?.delay ?? 0, ease: "power3.out" }
  );
}

export function staggerChildren(
  scope: Element | null,
  childSelector: string,
  options?: { stagger?: number; duration?: number }
) {
  if (!scope) return;
  const targets = scope.querySelectorAll(childSelector);
  if (!targets.length) return;
  const duration = motionDuration(options?.duration ?? 0.4);
  const stagger = prefersReducedMotion() ? 0 : (options?.stagger ?? 0.08);
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
    }
  );
}

export function presetListStagger(scope: Element | null) {
  return staggerChildren(scope, ".preset-list-item", { stagger: 0.05, duration: 0.3 });
}

export function sidebarFolderOpen(
  layers: Element[],
  onComplete?: () => void
) {
  if (!layers.length || prefersReducedMotion()) {
    onComplete?.();
    return;
  }
  const tl = gsap.timeline({ onComplete });
  layers.forEach((layer, i) => {
    tl.to(
      layer,
      {
        rotateX: -38 - i * 6,
        duration: 0.2,
        ease: "power2.out",
      },
      i * 0.04
    );
  });
  tl.to(layers, { rotateX: -12, duration: 0.35, stagger: 0.03, ease: "power2.inOut" }, "-=0.1");
  return tl;
}

export function tabContentEnter(target: gsap.TweenTarget) {
  const duration = motionDuration(0.35);
  return gsap.fromTo(
    target,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration, ease: "power3.out" }
  );
}

export function heroEntrance(scope: Element | null) {
  if (!scope) return;
  const duration = motionDuration(0.6);
  const targets = scope.querySelectorAll("[data-hero-item]");
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration, stagger: prefersReducedMotion() ? 0 : 0.12, ease: "power3.out" }
  );
}

export function dashboardCardStagger(scope: Element | null) {
  return staggerChildren(scope, ".dashboard-card", { stagger: 0.06, duration: 0.35 });
}

export function pageExitToApp(scope: Element | null, onComplete: () => void) {
  killLandingScrollTriggers();
  if (!scope || prefersReducedMotion()) {
    onComplete();
    return;
  }
  const tl = gsap.timeline({ onComplete });
  tl.to(scope.querySelectorAll("[data-hero-item]"), {
    opacity: 0,
    y: -16,
    duration: 0.35,
    stagger: 0.05,
    ease: "power2.in",
  }).to(
    scope.querySelector("[data-landing-preview]"),
    { opacity: 0, scale: 0.92, duration: 0.4, ease: "power2.in" },
    "-=0.2"
  );
  return tl;
}

export { gsap, useGSAP, ScrollTrigger };
