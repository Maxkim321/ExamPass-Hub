<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isLoggedIn } from '../utils/auth'

gsap.registerPlugin(ScrollTrigger)

const heroTitle = ref(null)
const heroSubtitle = ref(null)
const heroDesc = ref(null)
const heroActions = ref(null)
const featureCards = ref([])
const sectionTitle = ref(null)
const bgBlobs = ref([])

const features = [
  {
    icon: '📚',
    title: '资料分享',
    desc: '上传、检索、下载各科学习资料，与同学共建资源库。'
  },
  {
    icon: '✍️',
    title: '在线刷题',
    desc: '题库练习、错题本、进度追踪，助你高效备考。'
  },
  {
    icon: '💬',
    title: '社区交流',
    desc: '即时聊天、讨论区，与同校同学一起学习、答疑。'
  }
]

onMounted(() => {
  // 背景光晕动画：缓慢浮动
  const blobs = bgBlobs.value
  if (blobs.length) {
    gsap.to(blobs, {
      scale: 1.15,
      duration: 8,
      stagger: { each: 2, from: 'random' },
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
    blobs.forEach((blob, i) => {
      gsap.to(blob, {
        x: (i % 2 === 0 ? 1 : -1) * (30 + i * 15),
        y: (i % 3 === 0 ? -1 : 1) * (20 + i * 10),
        duration: 6 + i,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    })
  }

  // Hero 入场时间线
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo(heroTitle.value, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 })
    .fromTo(heroSubtitle.value, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')
    .fromTo(heroDesc.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
    .fromTo(heroActions.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')

  // 标题轻微浮动
  gsap.to(heroTitle.value, {
    y: -6,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  })

  // 功能卡片滚动触发
  gsap.fromTo(sectionTitle.value, { opacity: 0, y: 30 }, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    scrollTrigger: {
      trigger: sectionTitle.value,
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  })

  featureCards.value.forEach((card, i) => {
    gsap.fromTo(card, { opacity: 0, y: 50 }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: i * 0.12,
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    })
  })
})
</script>

<template>
  <main class="home">
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <div
          v-for="i in 5"
          :key="i"
          :ref="el => { if (el) bgBlobs[i - 1] = el }"
          class="hero-bg-blob"
          :class="`hero-bg-blob--${i}`"
        />
      </div>
      <div class="hero-inner">
        <h1 ref="heroTitle" class="hero-title">ExamPass Hub</h1>
        <p ref="heroSubtitle" class="hero-subtitle">大学生资料共享与刷题平台</p>
        <p ref="heroDesc" class="hero-desc">分享资料、刷题备考、交流讨论，一站搞定。</p>
        <div ref="heroActions" class="hero-actions">
          <template v-if="isLoggedIn">
            <router-link to="/profile" class="btn btn-primary">进入个人中心</router-link>
            <router-link to="/materials" class="btn btn-outline">浏览资料</router-link>
          </template>
          <template v-else>
            <router-link to="/materials" class="btn btn-primary">开始使用</router-link>
            <a href="#features" class="btn btn-outline">了解更多</a>
          </template>
        </div>
      </div>
      <div class="hero-gradient-edge" />
    </section>

    <section id="features" class="features">
      <h2 ref="sectionTitle" class="section-title">核心功能</h2>
      <div class="feature-grid">
        <article
          v-for="(item, index) in features"
          :key="index"
          :ref="el => { if (el) featureCards[index] = el }"
          class="feature-card"
        >
          <span class="feature-icon">{{ item.icon }}</span>
          <h3 class="feature-title">{{ item.title }}</h3>
          <p class="feature-desc">{{ item.desc }}</p>
        </article>
      </div>
    </section>

    <section class="cta">
      <template v-if="isLoggedIn">
        <p class="cta-text">欢迎回来，继续你的学习之旅</p>
        <router-link to="/creator-dashboard" class="btn btn-primary">进入创作者中心</router-link>
      </template>
      <template v-else>
        <p class="cta-text">加入 ExamPass Hub，让备考更轻松</p>
        <router-link to="/register" class="btn btn-primary">立即注册</router-link>
      </template>
    </section>
  </main>
</template>

<style scoped>
.home {
  min-height: 100%;
}

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 2rem 1.5rem;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: transparent;
}

.hero-bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  will-change: transform;
}
.hero-bg-blob--1 {
  width: 60vmax;
  height: 60vmax;
  left: -15%;
  top: -20%;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.06) 0%, transparent 70%);
}
.hero-bg-blob--2 {
  width: 50vmax;
  height: 50vmax;
  right: -10%;
  bottom: -15%;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.05) 0%, transparent 70%);
}
.hero-bg-blob--3 {
  width: 40vmax;
  height: 40vmax;
  left: 30%;
  bottom: -5%;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.04) 0%, transparent 70%);
}
.hero-bg-blob--4 {
  width: 35vmax;
  height: 35vmax;
  right: 25%;
  top: 10%;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.05) 0%, transparent 70%);
}
.hero-bg-blob--5 {
  width: 45vmax;
  height: 45vmax;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, rgba(0, 0, 0, 0.03) 0%, transparent 65%);
}

.hero-gradient-edge {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 200px;
  background: linear-gradient(to top, var(--bg) 0%, transparent 100%);
  pointer-events: none;
}

.hero-inner {
  position: relative;
  z-index: 1;
  max-width: 36rem;
}

.hero-title {
  font-size: clamp(2.25rem, 7vw, 3.75rem);
  font-weight: 800;
  color: #0a0a0a;
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
  text-shadow: none;
}

.hero-subtitle {
  font-size: 1.35rem;
  color: #404040;
  font-weight: 600;
  margin: 0 0 0.75rem;
  letter-spacing: 0.02em;
}

.hero-desc {
  font-size: 1.05rem;
  color: #525252;
  max-width: 28rem;
  margin: 0 auto 2rem;
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-actions .btn-primary {
  background: #0a0a0a;
  color: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}
.hero-actions .btn-primary:hover {
  background: #262626;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

.hero-actions .btn-outline {
  background: transparent;
  color: #0a0a0a;
  border: 2px solid rgba(0, 0, 0, 0.25);
}
.hero-actions .btn-outline:hover {
  background: rgba(0, 0, 0, 0.06);
  border-color: #0a0a0a;
  color: #0a0a0a;
  transform: translateY(-2px);
}

.btn {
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

.features {
  padding: 5rem 1.5rem;
  max-width: 64rem;
  margin: 0 auto;
  background: #fafafa;
}

.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #0a0a0a;
  text-align: center;
  margin: 0 0 2.5rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  text-align: center;
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
}

.feature-card:hover {
  border-color: #0a0a0a;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  transform: translateY(-4px);
}

.feature-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0 0 0.5rem;
}

.feature-desc {
  font-size: 0.9375rem;
  color: #525252;
  line-height: 1.5;
  margin: 0;
}

.cta {
  padding: 4rem 1.5rem;
  text-align: center;
  background: #f5f5f5;
}

.cta-text {
  font-size: 1.125rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0 0 1.25rem;
}

.cta .btn-primary {
  margin: 0;
  background: #0a0a0a;
  color: #fff;
}

.cta .btn-primary:hover {
  background: #262626;
}
</style>
