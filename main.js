gsap.registerPlugin(ScrollTrigger);

// --- 1. Canvas Image Sequence ---
const canvas = document.getElementById("hero-canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 240;
const currentFrame = index => (
  `public/ezgif-497286e49643a9a5-jpg/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
);

const images = [];
const bottle = {
  frame: 0
};

// Preload images
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Draw the first image when it loads
images[0].onload = render;

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const img = images[Math.floor(bottle.frame)];
  if(!img) return;

  const hRatio = canvas.width / img.width;
  const vRatio = canvas.height / img.height;
  const ratio = Math.max(hRatio, vRatio);
  const centerShift_x = (canvas.width - img.width*ratio) / 2;
  const centerShift_y = (canvas.height - img.height*ratio) / 2;

  context.drawImage(img, 0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width*ratio, img.height*ratio);
}

// GSAP ScrollTrigger for pinning and image sequence scrubbing
gsap.to(bottle, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-section",
    pin: true,
    scrub: 0.5, // Smooth scrubbing
    start: "top top",
    end: "+=4000", // Length of the scroll
  },
  onUpdate: render
});

// Update canvas size on resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});


// --- 2. Hero Text Animations ---
gsap.from(".fade-up-text", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  stagger: 0.2,
  ease: "power3.out",
  delay: 0.2
});

// --- 3. Particles Generation & Parallax (Ingredient Section) ---
const particlesContainer = document.getElementById('particles');
for(let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random sizes, positions and opacities
    const size = Math.random() * 40 + 10;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    particlesContainer.appendChild(particle);
    
    // Parallax effect for each particle
    gsap.to(particle, {
        y: () => -(Math.random() * 300 + 100), // Foreground moves faster if y is larger
        x: () => (Math.random() - 0.5) * 100,
        scrollTrigger: {
            trigger: ".ingredient-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });
}

// Staggered Text
gsap.from(".stagger-text", {
  scrollTrigger: {
    trigger: ".ingredient-section",
    start: "top 60%",
  },
  y: 100,
  opacity: 0,
  duration: 1.5,
  stagger: 0.4,
  ease: "power4.out"
});


// --- 4. Product Features (Cards) ---
gsap.from(".feature-card", {
  scrollTrigger: {
    trigger: ".features-section",
    start: "top 75%",
  },
  y: 100,
  opacity: 0,
  duration: 1.2,
  stagger: 0.2,
  ease: "back.out(1.5)"
});


// --- Interactive Images Parallax ---
gsap.to(".floating-strawberry", {
  scrollTrigger: {
    trigger: ".ingredient-section",
    start: "top bottom",
    end: "bottom top",
    scrub: 1.5
  },
  y: -250,
  rotation: 20,
  opacity: 1
});

gsap.to(".showcase-cluster", {
  scrollTrigger: {
    trigger: ".showcase-section",
    start: "top bottom",
    end: "bottom top",
    scrub: 2
  },
  y: -300,
  rotation: -15,
  opacity: 1,
  scale: 1.05
});

// --- 5. Cinematic Showcase (Parallax text) ---
gsap.to(".showcase-text", {
  scrollTrigger: {
    trigger: ".showcase-section",
    start: "top center",
    end: "center center",
    scrub: 1
  },
  opacity: 1,
  y: -50,
  scale: 1.1
});


// --- 6. Counters ---
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  ScrollTrigger.create({
    trigger: ".stats-section",
    start: "top 85%",
    once: true,
    onEnter: () => {
      const target = +counter.getAttribute('data-target');
      gsap.to(counter, {
        innerHTML: target,
        duration: 2.5,
        snap: { innerHTML: 1 },
        ease: "power2.out"
      });
    }
  });
});


// --- 7. Testimonials (Horizontal Slide) ---
const track = document.querySelector(".testimonials-track");

// Determine amount to scroll based on track width and viewport
gsap.to(track, {
  scrollTrigger: {
    trigger: ".testimonials-section",
    start: "top center",
    end: "bottom top",
    scrub: 1.5,
    pin: false
  },
  x: () => -(track.scrollWidth - window.innerWidth + window.innerWidth * 0.1), // 10% padding
  ease: "none"
});


// --- 8. CTA Section ---
gsap.from(".cta-title", {
  scrollTrigger: {
    trigger: ".cta-section",
    start: "top 70%",
  },
  scale: 0.9,
  y: 50,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".cta-subtitle", {
  scrollTrigger: {
    trigger: ".cta-section",
    start: "top 60%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".cta-section .glowing-btn", {
  scrollTrigger: {
    trigger: ".cta-section",
    start: "top 50%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.5)"
});
