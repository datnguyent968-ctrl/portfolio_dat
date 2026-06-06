gsap.registerPlugin(ScrollTrigger);

const glow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', e => {
  if (!glow) return;
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

const navLinks = document.querySelectorAll('.nav-link');
function setActive(id){
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
}
['about','goals','projects','summary','contact'].forEach(id => {
  ScrollTrigger.create({
    trigger: `#${id}`,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => setActive(id),
    onEnterBack: () => setActive(id)
  });
});

gsap.set('.hero-copy', { opacity: 0, x: -80, rotate: -2 });
gsap.set('.portrait-frame', { y: 80, rotateY: -18, rotateX: 8, scale: .82, opacity: 0 });
gsap.set('.floating-card', { opacity: 0, y: 60, scale: .8 });
gsap.set('.orbit', { opacity: 0, scale: .6 });
gsap.set('.scroll-chip', { opacity: 0, y: 20 });
gsap.set('.progress-count', { opacity: 0, y: 20 });

const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
introTl
  .to('.hero-copy', { opacity: 1, x: 0, rotate: 0, duration: .9 }, 0)
  .to('.portrait-frame', { opacity: 1, y: 0, rotateY: 0, rotateX: 0, scale: 1, duration: 1.05 }, .12)
  .to('.orbit', { opacity: 1, scale: 1, stagger: .08, duration: .7 }, .28)
  .to('.floating-card', { opacity: 1, y: 0, scale: 1, stagger: .09, duration: .65, ease: 'back.out(1.8)' }, .5)
  .to('.scroll-chip', { opacity: 1, y: 0, duration: .45 }, .8)
  .to('.progress-count', { opacity: 1, y: 0, duration: .45 }, .85);

// Đã tắt hiệu ứng ảnh nhảy liên tục để avatar đứng yên.

const aboutProgress = { value: 0 };
gsap.to(aboutProgress, {
  value: 100,
  duration: 1.1,
  ease: 'power2.out',
  onUpdate: () => {
    const progressNumber = document.getElementById('progressNumber');
    if (progressNumber) progressNumber.textContent = String(Math.round(aboutProgress.value)).padStart(3, '0');
  }
});

gsap.utils.toArray('.reveal-card, .project-card, .contact-card, .contact-figure').forEach((el, index) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 84%' },
    opacity: 0,
    y: 70,
    rotate: index % 2 ? 1.5 : -1.5,
    duration: .78,
    ease: 'power2.out'
  });
});
