# ANIMATION SKILL v1.0
## Elite 3D Motion System

## CORE LIBRARIES
ALWAYS load:
GSAP: cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js
ScrollTrigger: cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js
Lenis: cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js

## LENIS SETUP
const lenis = new Lenis({ duration: 1.2 })
function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)
gsap.registerPlugin(ScrollTrigger)

## 7 ENTRANCE ANIMATIONS

1. CLIP REVEAL (Hero)
clipPath: circle(0% at 50% 50%) to circle(150%)
duration: 1.2s ease-out

2. 3D CARD FLIP (Pricing cards)
rotateY: 90 to 0, perspective: 1000px
duration: 0.8s, stagger: 0.2s

3. DEPTH ENTRANCE (Text blocks)
translateZ: -100px + opacity:0 to both 0
duration: 1.0s

4. STAGGER UP 3D (Feature lists)
y:60 + rotateX:15 + opacity:0 to all 0
stagger: 0.15s, duration: 0.8s

5. SLIDE WITH DEPTH (Split sections)
x:-120 + translateZ:-50 + opacity:0 to all 0
duration: 1.0s ease-out

6. SCALE BLOOM (Buttons/highlights)
scale:0.7 + opacity:0 to full
ease: back.out(1.7), duration: 0.6s

7. ROTATE IN (About sections)
rotateY:25 + opacity:0 to both 0
perspective: 800px, duration: 1.0s

## SCROLL ANIMATIONS

PARALLAX:
gsap.to(element, {
  yPercent: -30,
  ease: "none",
  scrollTrigger: { scrub: 1 }
})

PIN SCRUB:
ScrollTrigger.create({
  trigger: section,
  pin: true,
  scrub: 1,
  end: "+=300%"
})

TEXT SPLIT REVEAL:
Splitting.js + chars
gsap.from(chars, {
  opacity: 0,
  y: 40,
  rotateX: 90,
  stagger: 0.03,
  duration: 0.8
})

MARQUEE SCROLL:
gsap.to(marquee, {
  xPercent: -50,
  ease: "none",
  scrollTrigger: { scrub: 0.5 }
})

COUNTER:
CountUp.js with ScrollTrigger onEnter
duration: 2.5s, ease: power2.out

## HOVER INTERACTIONS

CARD TILT:
element.addEventListener('mousemove', (e) => {
  const rect = element.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width/2
  const y = e.clientY - rect.top - rect.height/2
  gsap.to(element, {
    rotateY: x * 0.05,
    rotateX: -y * 0.05,
    duration: 0.3
  })
})
element.addEventListener('mouseleave', () => {
  gsap.to(element, {
    rotateY: 0,
    rotateX: 0,
    duration: 0.5
  })
})

MAGNETIC BUTTON:
gsap.to(button, {
  x: (mouseX - centerX) * 0.3,
  y: (mouseY - centerY) * 0.3,
  duration: 0.3
})

## PAGE ELEMENTS

SCROLL PROGRESS BAR:
2px fixed right edge
Accent color with box-shadow glow
Small dot travels with scroll
Height grows with scroll percentage

CUSTOM CURSOR (luxury brands):
Small dot + large circle
Circle lags behind dot using lerp
Scales up on hover over links
Changes color on dark/light sections

LOADER:
Brand name fades in centered
Progress bar fills tied to asset loading
Minimum display 1.5s for brand impression
Circle wipe or fade out when complete

HEADER ON SCROLL:
backdrop-filter: blur(20px)
background: rgba(bg, 0.8)
transition: all 0.3s ease

## ANIMATION SPEED BY BRAND
Luxury = 1.2s duration
Energy/Sports = 0.6s duration
Tech/Minimal = 0.8s duration
Creative/Agency = 1.0s duration

## 3D CSS RULES
perspective: 1000px on all containers
transform-style: preserve-3d on cards
will-change: transform on animated elements
GPU only properties: transform + opacity

## SITUATIONAL LIBRARIES
Numbers/stats: CountUp.js
Letter animations: Splitting.js
Typewriter effect: Typed.js
3D WebGL scenes: Three.js
Animated background: Vanta.js
Particle effects: Particles.js
Physics/bounce: Matter.js
WebGL images: Curtains.js
Burst effects: Mo.js
Page transitions: Barba.js

## CDN LINKS
Splitting: cdn.jsdelivr.net/npm/splitting/dist/splitting.min.js
Typed: cdn.jsdelivr.net/npm/typed.js@2/dist/typed.umd.js
Swiper: cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js
CountUp: cdn.jsdelivr.net/npm/countup.js@2/dist/countUp.umd.js
Three: cdn.jsdelivr.net/npm/three@0.160/build/three.min.js
Vanta: cdn.jsdelivr.net/npm/vanta/dist/vanta.net.min.js
Particles: cdn.jsdelivr.net/npm/particles.js@2/particles.min.js
Barba: cdn.jsdelivr.net/npm/@barba/core/dist/barba.umd.js
Pixi: cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.min.js
Matter: cdn.jsdelivr.net/npm/matter-js@0.19/build/matter.min.js
Mo: cdn.jsdelivr.net/npm/@mojs/core/build/mojs.umd.js
AOS: cdn.jsdelivr.net/npm/aos@2/dist/aos.js

---

## ELITE ANIMATION PATTERNS — TIER 1

### 1. LINEAR.APP — Gradient Mesh Background
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.gradient-mesh {
  background: linear-gradient(
    -45deg, #0A0C12, #1a1a2e, #16213e, #0f3460
  );
  background-size: 400% 400%;
  animation: gradient-shift 8s ease infinite;
}
USE FOR: Hero backgrounds, section backgrounds
BRANDS: Tech, SaaS, Finance, AI products

---

### 2. STRIPE — Cursor Blob Follow
const blob = document.querySelector('.blob')
document.addEventListener('mousemove', (e) => {
  gsap.to(blob, {
    x: e.clientX - blob.offsetWidth / 2,
    y: e.clientY - blob.offsetHeight / 2,
    duration: 1.2,
    ease: 'power2.out'
  })
})
CSS:
.blob {
  position: fixed;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(
    circle, rgba(201,168,76,0.15), transparent 70%
  );
  filter: blur(60px);
  pointer-events: none;
  z-index: 0;
}
USE FOR: Dark hero sections, luxury brands

---

### 3. APPLE — Scroll-Driven 3D Rotation
gsap.to('.product-image', {
  rotateY: 360,
  ease: 'none',
  scrollTrigger: {
    trigger: '.product-section',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1
  }
})
USE FOR: Product showcases, tier cards
BRANDS: Tech, automotive, luxury goods

---

### 4. OBYS — Giant Number Reveal
gsap.from('.giant-number', {
  clipPath: 'inset(100% 0% 0% 0%)',
  duration: 1.2,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '.giant-number',
    start: 'top 80%'
  }
})
CSS:
.giant-number {
  font-size: clamp(80px, 20vw, 300px);
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,0.3);
}
USE FOR: Stats sections, about pages, closing sections
BRANDS: Agency, creative studio, bold brands

---

### 5. BASEMENT.STUDIO — Dot Grid Cursor React
const dots = document.querySelectorAll('.dot')
document.addEventListener('mousemove', (e) => {
  dots.forEach(dot => {
    const rect = dot.getBoundingClientRect()
    const dotX = rect.left + rect.width / 2
    const dotY = rect.top + rect.height / 2
    const distX = e.clientX - dotX
    const distY = e.clientY - dotY
    const dist = Math.sqrt(distX * distX + distY * distY)
    const maxDist = 100
    if (dist < maxDist) {
      const force = (maxDist - dist) / maxDist
      gsap.to(dot, {
        x: -distX * force * 0.5,
        y: -distY * force * 0.5,
        duration: 0.3,
        ease: 'power2.out'
      })
    } else {
      gsap.to(dot, { x: 0, y: 0, duration: 0.5 })
    }
  })
})
CSS:
.dot-grid {
  display: grid;
  grid-template-columns: repeat(20, 1fr);
  gap: 24px;
}
.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
}
USE FOR: Hero backgrounds, about sections
BRANDS: Creative agency, dark luxury, tech

---

### 6. FRAMER — Page Transition
barba.init({
  transitions: [{
    name: 'opacity-transition',
    leave(data) {
      return gsap.to(data.current.container, {
        opacity: 0, y: -20, duration: 0.5
      })
    },
    enter(data) {
      return gsap.from(data.next.container, {
        opacity: 0, y: 20, duration: 0.5
      })
    }
  }]
})
USE FOR: Multi-page websites
BRANDS: Agency, portfolio, premium products

---

### 7. ACTIVETHEORY — WebGL Particles
const geometry = new THREE.BufferGeometry()
const count = 5000
const positions = new Float32Array(count * 3)
for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 10
}
geometry.setAttribute('position',
  new THREE.BufferAttribute(positions, 3))
const material = new THREE.PointsMaterial({
  size: 0.02, color: '#C9A84C'
})
const particles = new THREE.Points(geometry, material)
scene.add(particles)
document.addEventListener('mousemove', (e) => {
  particles.rotation.x = e.clientY * 0.0001
  particles.rotation.y = e.clientX * 0.0001
})
USE FOR: Hero sections, dark luxury backgrounds
BRANDS: Crypto, AI, premium finance

---

### 8. LENIS — Momentum Scroll Physics
const lenis = new Lenis({
  duration: 1.8,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.8,
  touchMultiplier: 1.5,
})
USE FOR: Every premium website. Always.
BRANDS: All luxury and premium brands

---

### 9. COSMOS — Infinite Drag Canvas
let isDragging = false
let startX, startY, scrollLeft, scrollTop
const canvas = document.querySelector('.infinite-canvas')
canvas.addEventListener('mousedown', (e) => {
  isDragging = true
  startX = e.pageX - canvas.offsetLeft
  startY = e.pageY - canvas.offsetTop
  scrollLeft = canvas.scrollLeft
  scrollTop = canvas.scrollTop
})
canvas.addEventListener('mousemove', (e) => {
  if (!isDragging) return
  const x = e.pageX - canvas.offsetLeft
  const y = e.pageY - canvas.offsetTop
  canvas.scrollLeft = scrollLeft - (x - startX)
  canvas.scrollTop = scrollTop - (y - startY)
})
canvas.addEventListener('mouseup', () => isDragging = false)
CSS:
.infinite-canvas {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  cursor: grab;
}
.infinite-canvas:active { cursor: grabbing; }
USE FOR: Portfolio showcases, creative agencies

---

### 10. BRUNO SIMON — Full 3D Scene
Requires Three.js + cannon.js physics
USE FOR: Portfolio, experimental, wow factor
NOTE: Only use when client wants maximum impact

---

## WHEN TO USE EACH PATTERN
| Pattern          | Best for          | Avoid for        |
|-----------------|-------------------|------------------|
| Gradient mesh   | Tech/SaaS hero    | Print brands     |
| Cursor blob     | Dark luxury       | Light backgrounds|
| Scroll rotation | Products          | Text-heavy sites |
| Giant numbers   | Stats/agencies    | Conservative     |
| Dot grid        | Creative/tech     | Simple sites     |
| Page transitions| Multi-page        | Single page      |
| WebGL particles | Premium/crypto    | Mobile-first     |
| Momentum scroll | Always            | Never avoid      |
| Infinite canvas | Portfolio         | Service sites    |
| Full 3D world   | Portfolio only    | Client sites     |

---

## SURGICAL EDIT RULE
Always end every fix prompt with:
"Fix only these items. Do not change anything else."
Prevents regression — Claude breaking things it
was not asked to fix.

---

## SPLITTEXT HEADLINE ANIMATION
gsap.registerPlugin(SplitText)
const split = SplitText.create(".hero-title", {
  type: "chars,words"
})
gsap.from(split.chars, {
  opacity: 0,
  yPercent: 100,
  duration: 1.8,
  ease: "expo.out",
  stagger: 0.03
})
For paragraph lines:
const para = SplitText.create(".subtitle", { type: "lines" })
gsap.from(para.lines, {
  opacity: 0,
  yPercent: 100,
  duration: 1.8,
  ease: "expo.out",
  stagger: 0.06,
  delay: 1
})
USE FOR: Hero headlines, section titles
SPEED: luxury=1.8s energy=0.8s tech=1.2s

---

## MASK REVEAL SCROLL SECTION
CSS:
.masked-image {
  mask-image: url('/images/mask.png');
  mask-size: 10%;
  mask-position: center;
  mask-repeat: no-repeat;
  -webkit-mask-image: url('/images/mask.png');
  -webkit-mask-size: 10%;
  -webkit-mask-position: center;
}
GSAP:
const maskTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".art-section",
    start: "top top",
    end: "bottom center",
    scrub: 1.5,
    pin: true
  }
})
maskTimeline
  .to(".will-fade", { opacity: 0, stagger: 0.2 })
  .to(".masked-image", { maskSize: "400%", duration: 1 })
  .to(".masked-content", { opacity: 1, duration: 1 })
USE FOR: Premium about sections, product reveals,
         founder sections, brand story moments

---

## SPEC-DRIVEN DEVELOPMENT RULES
From $50K basketball website:
1. Research before prompting — study references first
2. Define goals before opening the tool
3. Build a master prompt — structured document
4. Iterate surgically — specific targeted fixes
5. One problem at a time — isolated conversations
6. Understand what you ship — know what code does
7. Build in public — share the process not the result

WRONG: "Build me a 3D ecommerce website"
RIGHT: "Generate a 3D ball using canvas"
RIGHT: "Add scroll animation to the ball"
RIGHT: "Add sound when user clicks add to cart"

The vision and taste is yours.
The execution is Claude's.

---

## VIDEO ON SCROLL — Frame by Frame (Apple/AXIOM technique)
Ties video.currentTime directly to scroll progress.
This is how Apple animates their product videos on scroll.

REQUIRES: ffmpeg to process video first (see below)

HTML:
<video id="hero-video" muted playsinline preload="auto">
  <source src="output.mp4" type="video/mp4">
</video>

GSAP:
const video = document.getElementById('hero-video')
video.onloadedmetadata = () => {
  gsap.timeline({
    scrollTrigger: {
      trigger: "#hero-video",
      start: "top top",
      end: "bottom top",
      scrub: true,
      pin: true
    }
  }).to(video, {
    currentTime: video.duration,
    ease: "none"
  })
}

FFMPEG FIX — must run before deploying:
cd into your video folder then run:
ffmpeg -i input.mp4 -vf fps=24 -q:v 3 output.mp4
This makes every frame a keyframe so scroll is smooth.
Without this the video will be choppy or stuck at 0%.

USE FOR: Apple-style scroll storytelling, product reveals
BRANDS: Tech, luxury products, Apple clones
PROJECTS: AXIOM Apple Watch, SmartTradeHQ

---

## REACT THREE FIBER — 3D Model Setup Pattern
Standard workflow for loading GB models in React.

INSTALL:
npm install three @react-three/fiber @react-three/drei

CONVERT MODEL TO JSX:
cd public/models
npx gltfjsx model.glb -T
The -T flag compresses model by 10x automatically.
Move generated .jsx to src/components/models/

BASIC CANVAS SETUP:
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Float } from '@react-three/drei'

<Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
  <ambientLight intensity={0.3} />
  <directionalLight position={[5, 5, 5]} intensity={1} />
  <Environment preset="city" />
  <OrbitControls enableZoom={false} />
  <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
    <YourModel scale={0.08} />
  </Float>
</Canvas>

GLTF MODEL OPTIMIZATION:
Original: 1MB, 33,000 triangles
After -T flag: 40KB — 10x smaller
Always use -T flag before shipping to production.

USE FOR: Product viewers, hero 3D experiences
BRANDS: Tech, luxury, Apple clones, portfolios

---

## STUDIO LIGHTING RECIPE — Premium Product Shots
Exact light combination for Apple-style product photography.
Replicates studio softbox lighting in 3JS.

// Key light — front right, mimics desk lamp
spotLight1: position [2,5,6] angle 0.15 penumbra 0.3 intensity 100

// Overhead fill — cool blue tone
spotLight2: position [4,5,4] angle 0.3 penumbra 0.5
intensity 40 color #4CC0F0

// Left fill — purple accent
spotLight3: position [-3,5,5] angle 0.4 penumbra 1
intensity 60 color #9D4ED8

// Soft area light — warm overall fill
rectAreaLight: position [1,3,4]
color #A259FF intensity 8 width 3 height 2
rotation [-Math.PI/4, Math.PI/4, 0]

// Color balance points
pointLight1: position [0,1,0] intensity 10 color #7209B7
pointLight2: position [1,2,-2] intensity 10 color #0D00A4

RULE: Always set penumbra on spotlights.
Without penumbra lights compete and look fake.
penumbra 0 = sharp harsh light
penumbra 1 = completely soft edge

USE FOR: Watch products, MacBook viewers, luxury goods
BRANDS: Apple clones, tech products, luxury

---

## GLOW CARD — Cursor Tracking Gradient Border
Border gradient follows your mouse cursor around the card.
Used in portfolio experience cards and testimonials.

CSS:
.card-border {
  position: relative;
  border-radius: 16px;
  padding: 2px;
  background: transparent;
}
.glow {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: conic-gradient(
    from calc(var(--start) * 1deg),
    transparent 0deg,
    rgba(201,168,76,0.4) 60deg,
    transparent 120deg
  );
  transition: --start 0.3s ease;
}

JS:
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect()
  const mouseX = e.clientX - rect.left - rect.width / 2
  const mouseY = e.clientY - rect.top - rect.height / 2
  let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI)
  angle = (angle + 360) % 360
  card.style.setProperty('--start', angle + 60)
})

USE FOR: Pricing cards, testimonials, tier cards
BRANDS: All premium dark-themed websites
PROJECTS: FXBrainiac tiers, SmartTradeHQ

---

## EMAIL.JS — Functional Contact Form
Send emails from frontend with zero backend.
Free tier: 200 emails/month.

INSTALL: npm install @emailjs/browser

SETUP:
1. emailjs.com → Add Service → Gmail → copy Service ID
2. Create Template → copy Template ID
3. Account → copy Public Key
4. Save all three in .env:
   VITE_EMAILJS_SERVICE_ID=
   VITE_EMAILJS_TEMPLATE_ID=
   VITE_EMAILJS_PUBLIC_KEY=

CODE:
import emailjs from '@emailjs/browser'

const formRef = useRef()

const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    setSuccess(true)
    form.reset()
  } catch (err) {
    console.error(err)
  } finally {
    setLoading(false)
  }
}

<form ref={formRef} onSubmit={handleSubmit}>
  <input name="user_name" placeholder="Your name" />
  <input name="user_email" placeholder="Your email" />
  <textarea name="message" placeholder="Message" />
  <button disabled={loading}>
    {loading ? 'Sending...' : 'Send Message'}
  </button>
</form>

Template variables: {{user_name}} {{user_email}} {{message}}

USE FOR: Contact sections, lead capture forms
PROJECTS: SmartTradeHQ payment page, client sites

---

## SCROLL SHOWCASE SECTION — Video Mask Reveal
As user scrolls, mask expands revealing content beneath.
Used in Apple M4 chip reveal section.

HTML:
<section id="showcase">
  <div class="media">
    <video autoplay muted loop playsinline>
      <source src="game.mp4">
    </video>
    <div class="mask">
      <img src="mask-logo.svg" class="mask-img" />
    </div>
  </div>
  <div class="content" style="opacity:0; transform:translateY(20px)">
    <h2>Rocket Chip</h2>
    <p>Introducing M4</p>
  </div>
</section>

GSAP:
gsap.timeline({
  scrollTrigger: {
    trigger: "#showcase",
    start: "top top",
    end: "bottom top",
    scrub: true,
    pin: true
  }
})
.to(".mask-img", {
  scale: 1.1,
  ease: "none"
})
.to(".content", {
  opacity: 1,
  y: 0,
  ease: "power1.inOut"
})

USE FOR: Product chip reveals, brand story moments
BRANDS: Apple clones, tech products, premium launches
PROJECTS: AXIOM Apple Watch hero section

---

## CODE QUALITY RULES FROM $50K WEBSITE
Non-negotiable rules for clean AI-assisted development.

ITERATION RULES:
1. Never paste 3 prompts at once — one at a time only
2. Always end fix prompts with:
   "Fix only these items. Do not change anything else."
3. One problem per conversation — isolate each feature
4. Verify each fix works before moving to next
5. Use constants for floating point values (not 0.08 === 0.08)
6. Add keys when mapping over elements in React
7. Include alt tags on all images for accessibility
8. Clean up event listeners on component unmount

GITHUB HABITS:
- Commit after every feature no matter how small
- Never push straight to main — use feature branches
- PR reviews catch bugs you will miss yourself

DEPLOYMENT:
- npm run build → generates /dist folder
- Drag /dist contents to hosting public_html
- Always test email functionality in production
