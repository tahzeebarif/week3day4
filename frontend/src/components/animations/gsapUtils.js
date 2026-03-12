import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const fadeInUp = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', ...options }
  );
};

export const fadeIn = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0 },
    { opacity: 1, duration: 0.5, ease: 'power2.out', ...options }
  );
};

export const staggerIn = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 30, scale: 0.95 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.08,
      ...options,
    }
  );
};

export const slideInLeft = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, x: -60 },
    { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', ...options }
  );
};

export const slideInRight = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, x: 60 },
    { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', ...options }
  );
};

export const scaleIn = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)', ...options }
  );
};

export const countUp = (el, endValue, duration = 1.5) => {
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: endValue,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      if (el) el.textContent = Math.round(obj.val);
    },
  });
};

export const pageEnter = (container) => {
  return gsap.fromTo(
    container,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
  );
};

export const dialogEnter = (el) => {
  return gsap.fromTo(
    el,
    { opacity: 0, scale: 0.9, y: -20 },
    { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' }
  );
};

export const notificationEnter = (el) => {
  const tl = gsap.timeline();
  tl.fromTo(el, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(1.4)' })
    .to(el, { opacity: 0, x: 60, duration: 0.4, ease: 'power2.in', delay: 2.2 });
  return tl;
};

export const floatAnimation = (targets) => {
  return gsap.to(targets, {
    y: -12,
    duration: 2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
};

export const scrollReveal = (targets, options = {}) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: targets,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      ...options,
    }
  );
};
