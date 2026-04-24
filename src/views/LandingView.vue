<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import { isLoggedIn } from '../utils/auth'

const router = useRouter()
const heroTitle = ref(null)
const heroSubtitle = ref(null)
const heroDesc = ref(null)
const heroActions = ref(null)
const bgBlobs = ref([])
const decorRefs = ref([])

const decorIcons = [
  /* 线条小狗 */
  `<svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M20 45c0-5 5-12 15-12s15 7 15 12M25 28a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM55 28a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM30 38l5 4M50 38l-5 4M35 48l10 4M40 20v-4M20 25l-3-2M60 25l3-2M38 15l2-6M42 15l-2-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  /* 书本 */
  `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M8 8h14v32H8V8zM26 8h14v32H26V8zM8 8c0 4 6 6 12 6M8 24c6 0 12 2 12 6M26 8c0 4-6 6-12 6M26 24c-6 0-12 2-12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  /* 学士帽 */
  `<svg viewBox="0 0 56 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M28 4L4 14v4l24 10 24-10v-4L28 4zM4 22v8l24 10 24-10v-8M16 26v6l12 6 12-6v-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  /* 铅笔 */
  `<svg viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M8 40L4 44l4-4 4 4-4 4zM8 40l24-24 4 4-24 24-4-4zM32 12l4-4 4 4-4 4-4-4zM32 12L8 28" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  /* 小线条狗头 */
  `<svg viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M20 28a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM44 28a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM32 36c0-4-4-8-12-8s-12 4-12 8M32 36c0-4 4-8 12-8s12 4 12 8M26 24l-4-2M38 24l4-2M28 16l2-6M36 16l-2-6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  /* 灯泡/想法 */
  `<svg viewBox="0 0 32 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="decor-svg"><path d="M16 4c-6 0-10 6-10 12 0 4 2 6 4 8v8h12v-8c2-2 4-4 4-8 0-6-4-12-10-12zM16 44v-4M12 44h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
]

function goToApp() {
  router.push('/home')
}

onMounted(() => {
  const blobs = bgBlobs.value
  if (blobs.length) {
    gsap.to(blobs, {
      scale: 1.12,
      duration: 10,
      stagger: { each: 2, from: 'random' },
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
    blobs.forEach((blob, i) => {
      gsap.to(blob, {
        x: (i % 2 === 0 ? 1 : -1) * (25 + i * 10),
        y: (i % 3 === 0 ? -1 : 1) * (15 + i * 8),
        duration: 7 + i,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    })
  }

  decorRefs.value.forEach((el, i) => {
    if (!el) return
    gsap.to(el, {
      y: (i % 2 === 0 ? -8 : 8),
      duration: 4 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
  })

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo(heroTitle.value, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.9 })
    .fromTo(heroSubtitle.value, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.45')
    .fromTo(heroDesc.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
    .fromTo(heroActions.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
})
</script>

<template>
  <div class="landing">
    <div class="landing-bg" aria-hidden="true">
      <div
        v-for="i in 5"
        :key="i"
        :ref="el => { if (el) bgBlobs[i - 1] = el }"
        class="landing-bg-blob"
        :class="`landing-bg-blob--${i}`"
      />
    </div>
    <!-- 背景装饰：线条小狗、书本、学士帽等 -->
    <div class="landing-decor" aria-hidden="true">
      <div
        v-for="(icon, idx) in decorIcons"
        :key="idx"
        :ref="el => { if (el) decorRefs[idx] = el }"
        class="decor-item"
        :class="`decor-item--${idx}`"
        v-html="icon"
      />
    </div>
    <div class="landing-inner">
      <h1 ref="heroTitle" class="landing-title">ExamPass Hub</h1>
      <p ref="heroSubtitle" class="landing-subtitle">大学生资料共享与刷题平台</p>
      <p ref="heroDesc" class="landing-desc">分享资料、刷题备考、交流讨论，一站搞定。</p>
      <div ref="heroActions" class="landing-actions">
        <template v-if="isLoggedIn">
          <router-link to="/profile" class="btn btn-primary">进入个人中心</router-link>
          <router-link to="/home" class="btn btn-outline">浏览首页</router-link>
        </template>
        <template v-else>
          <button type="button" class="btn btn-primary" @click="goToApp">开始使用</button>
          <router-link to="/home" class="btn btn-outline">了解更多</router-link>
        </template>
      </div>
      <p class="landing-gallery-label">平台一览</p>
      <div class="landing-gallery">
        <img src="/images/1770745739102.png" alt="展示图 1" class="landing-gallery-img" />
        <img src="/images/1770745780018.png" alt="展示图 2" class="landing-gallery-img" />
        <img src="/images/1770745781928.png" alt="展示图 3" class="landing-gallery-img" />
        <img src="/images/1770745784955.png" alt="展示图 4" class="landing-gallery-img" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.landing {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 2rem 1.5rem;
}

.landing-bg {
  position: absolute;
  inset: 0;
  background: transparent;
}

.landing-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
}

.landing-bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.25;
  will-change: transform;
}
.landing-bg-blob--1 {
  width: 58vmax;
  height: 58vmax;
  left: -12%;
  top: -18%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, transparent 70%);
}
.landing-bg-blob--2 {
  width: 48vmax;
  height: 48vmax;
  right: -8%;
  bottom: -12%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, transparent 70%);
}
.landing-bg-blob--3 {
  width: 38vmax;
  height: 38vmax;
  left: 28%;
  bottom: -5%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%);
}
.landing-bg-blob--4 {
  width: 32vmax;
  height: 32vmax;
  right: 22%;
  top: 8%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, transparent 70%);
}
.landing-bg-blob--5 {
  width: 42vmax;
  height: 42vmax;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, rgba(255, 255, 255, 0.35) 0%, transparent 65%);
}

.landing-decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.decor-item {
  position: absolute;
  color: rgba(0, 0, 0, 0.08);
  will-change: transform;
}

.decor-item .decor-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.decor-item--0 { left: 8%;  top: 18%; width: 80px;  height: 60px; }
.decor-item--1 { right: 12%; top: 22%; width: 56px;  height: 56px; }
.decor-item--2 { left: 15%; bottom: 25%; width: 64px;  height: 46px; }
.decor-item--3 { right: 18%; bottom: 20%; width: 44px;  height: 52px; }
.decor-item--4 { left: 50%;  top: 12%; width: 72px;  height: 54px; transform: translateX(-50%); }
.decor-item--5 { right: 8%;  top: 45%; width: 36px;  height: 54px; }

@media (min-width: 768px) {
  .decor-item--0 { width: 100px; height: 75px; left: 6%;  top: 15%; }
  .decor-item--1 { width: 72px;  height: 72px; right: 10%; top: 18%; }
  .decor-item--2 { width: 80px;  height: 57px; left: 12%; bottom: 22%; }
  .decor-item--3 { width: 56px;  height: 67px; right: 14%; bottom: 18%; }
  .decor-item--4 { width: 90px;  height: 68px; }
  .decor-item--5 { width: 44px;  height: 66px; right: 6%;  top: 42%; }
}

.landing-inner {
  position: relative;
  z-index: 1;
  max-width: 36rem;
}

.landing-title {
  font-size: clamp(2.25rem, 7vw, 3.75rem);
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
  text-shadow: none;
}

.landing-subtitle {
  font-size: 1.35rem;
  color: #0a0a0a;
  font-weight: 600;
  margin: 0 0 0.75rem;
  letter-spacing: 0.02em;
}

.landing-desc {
  font-size: 1.05rem;
  color: #475569;
  max-width: 28rem;
  margin: 0 auto 2rem;
  line-height: 1.65;
}

.landing-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.landing-actions .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: var(--radius);
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s, color 0.2s, border-color 0.2s;
  border: 2px solid transparent;
  cursor: pointer;
}

.landing-actions .btn-primary {
  background: #0a0a0a;
  color: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}
.landing-actions .btn-primary:hover {
  background: #262626;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

.landing-actions .btn-outline {
  background: rgba(255, 255, 255, 0.8);
  color: #0a0a0a;
  border: 2px solid rgba(0, 0, 0, 0.2);
}
.landing-actions .btn-outline:hover {
  background: #fff;
  border-color: #0a0a0a;
  color: #0a0a0a;
  transform: translateY(-2px);
  text-decoration: none;
}

.landing-gallery-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #94a3b8;
  letter-spacing: 0.08em;
  margin: 2.5rem 0 1rem;
  text-transform: uppercase;
}

.landing-gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  max-width: 36rem;
  margin: 0 auto;
}

.landing-gallery-img {
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  object-fit: cover;
  aspect-ratio: 4/3;
  opacity: 0.92;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: opacity 0.25s ease, box-shadow 0.25s ease;
}

.landing-gallery-img:hover {
  opacity: 1;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

@media (min-width: 640px) {
  .landing-gallery {
    grid-template-columns: repeat(4, 1fr);
    gap: 0.875rem;
  }
}
</style>
