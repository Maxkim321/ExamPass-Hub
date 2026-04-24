<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import gsap from 'gsap'
import { login } from '../utils/auth'
import api from '../utils/api'

const route = useRoute()
const router = useRouter()

const isLogin = computed(() => route.path === '/login')
const mode = ref(isLogin.value ? 'login' : 'register')

const email = ref('')
const password = ref('')
const name = ref('')
const confirmPassword = ref('')
const code = ref('')
const useCodeLogin = ref(false)
const loading = ref(false)
const success = ref(false)
const error = ref('')

const cardRef = ref(null)
const formRef = ref(null)
const tabRefs = ref([null, null])
const pillRef = ref(null)
const successCheckRef = ref(null)
const successCircleRef = ref(null)
const successParticlesRef = ref([])
const shapesRef = ref([])
const PARTICLE_COUNT = 12

watch(() => route.path, (path) => {
  mode.value = path === '/login' ? 'login' : 'register'
  error.value = ''
  if (formRef.value) {
    gsap.fromTo(formRef.value, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' })
  }
  if (pillRef.value && tabRefs.value[0] && tabRefs.value[1]) {
    const target = path === '/login' ? tabRefs.value[0] : tabRefs.value[1]
    if (target) gsap.to(pillRef.value, { x: target.offsetLeft, width: target.offsetWidth, duration: 0.3, ease: 'power2.out' })
  }
}, { immediate: false })

function goLogin() {
  router.push('/login')
}
function goRegister() {
  router.push('/register')
}

async function doSubmit() {
  loading.value = true
  error.value = ''
  
  try {
    let result
    if (isLogin.value) {
      result = await api.auth.login({ email: email.value, password: password.value })
    } else {
      if (password.value !== confirmPassword.value) {
        throw new Error('两次密码输入不一致')
      }
      result = await api.auth.register({ name: name.value, email: email.value, password: password.value })
    }
    
    login(result.token, result.user)
    success.value = true
    playSuccessAnimation()
  } catch (err) {
    error.value = err.message || '请求失败，请重试'
  } finally {
    loading.value = false
  }
}

function playSuccessAnimation() {
  const check = successCheckRef.value
  const circle = successCircleRef.value
  if (!check || !circle) {
    setTimeout(() => router.push('/profile'), 1200)
    return
  }
  const path = check.querySelector('path')
  if (path) {
    const len = path.getTotalLength()
    path.style.strokeDasharray = len
    path.style.strokeDashoffset = len
    gsap.to(path, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' })
  }
  gsap.fromTo(circle, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.2)' })
  gsap.to(circle, { scale: 1.05, duration: 0.3, delay: 0.5, yoyo: true, repeat: 1 })
  successParticlesRef.value.forEach((el, i) => {
    if (!el) return
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2
    const dist = 60 + Math.random() * 40
    gsap.fromTo(el, { scale: 0, x: 0, y: 0, opacity: 1 }, {
      scale: 1,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
      ease: 'power2.out'
    })
  })
  setTimeout(() => router.push('/profile'), 1600)
}

onMounted(() => {
  if (cardRef.value) {
    gsap.fromTo(cardRef.value, { opacity: 0, y: 30, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.1)' })
  }
  const inputs = formRef.value?.querySelectorAll('.input-wrap')
  if (inputs?.length) {
    gsap.fromTo(inputs, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, delay: 0.2, ease: 'power2.out' })
  }
  const tabIdx = route.path === '/login' ? 0 : 1
  if (pillRef.value && tabRefs.value[tabIdx]) {
    const t = tabRefs.value[tabIdx]
    gsap.set(pillRef.value, { x: t.offsetLeft, width: t.offsetWidth })
  }
  shapesRef.value.forEach((el, i) => {
    if (!el) return
    gsap.to(el, {
      y: (i % 2 === 0 ? -1 : 1) * (12 + i * 4),
      duration: 3 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.2
    })
    gsap.to(el, {
      rotation: (i % 2 === 0 ? 1 : -1) * (5 + i * 2),
      duration: 5 + i,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
  })
})
</script>

<template>
  <div class="auth-page">
    <div class="auth-bg">
      <div
        v-for="i in 6"
        :key="i"
        :ref="el => { if (el) shapesRef[i - 1] = el }"
        class="auth-shape"
        :class="`auth-shape--${i}`"
      />
    </div>

    <div v-if="success" class="success-overlay">
      <div class="success-center">
        <div
          v-for="i in PARTICLE_COUNT"
          :key="i"
          :ref="el => { if (el) successParticlesRef[i - 1] = el }"
          class="success-particle"
        />
        <div ref="successCircleRef" class="success-circle">
          <svg ref="successCheckRef" class="success-check" viewBox="0 0 52 52" fill="none">
            <path
              d="M14 27l8 8 16-18"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
      <p class="success-text">{{ isLogin ? '登录成功' : '注册成功' }}</p>
    </div>

    <div class="auth-container">
      <div ref="cardRef" class="auth-card">
        <div class="auth-card-inner">
          <div class="auth-tabs">
            <button
              type="button"
              :ref="el => { tabRefs[0] = el }"
              class="auth-tab"
              :class="{ 'auth-tab--active': isLogin }"
              @click="goLogin"
            >
              登录
            </button>
            <button
              type="button"
              :ref="el => { tabRefs[1] = el }"
              class="auth-tab"
              :class="{ 'auth-tab--active': !isLogin }"
              @click="goRegister"
            >
              注册
            </button>
            <div ref="pillRef" class="auth-tab-pill" aria-hidden="true" />
          </div>

          <form ref="formRef" class="auth-form" @submit.prevent="doSubmit">
            <template v-if="isLogin">
              <div class="input-wrap">
                <label class="input-label">邮箱</label>
                <input
                  v-model="email"
                  type="email"
                  class="input"
                  placeholder="your@email.com"
                  autocomplete="email"
                />
              </div>
              <div v-if="!useCodeLogin" class="input-wrap">
                <label class="input-label">密码</label>
                <input
                  v-model="password"
                  type="password"
                  class="input"
                  placeholder="请输入密码"
                  autocomplete="current-password"
                />
              </div>
              <div v-else class="input-wrap">
                <label class="input-label">验证码</label>
                <div class="input-row">
                  <input v-model="code" type="text" class="input" placeholder="6 位验证码" maxlength="6" />
                  <button type="button" class="btn-code">获取验证码</button>
                </div>
              </div>
              <button type="button" class="auth-switch-mode" @click="useCodeLogin = !useCodeLogin">
                {{ useCodeLogin ? '使用密码登录' : '使用验证码登录' }}
              </button>
            </template>
            <template v-else>
              <div class="input-wrap">
                <label class="input-label">昵称</label>
                <input v-model="name" type="text" class="input" placeholder="如何称呼你" autocomplete="name" />
              </div>
              <div class="input-wrap">
                <label class="input-label">邮箱</label>
                <input
                  v-model="email"
                  type="email"
                  class="input"
                  placeholder="your@email.com"
                  autocomplete="email"
                />
              </div>
              <div class="input-wrap">
                <label class="input-label">密码</label>
                <input
                  v-model="password"
                  type="password"
                  class="input"
                  placeholder="至少 8 位"
                  autocomplete="new-password"
                />
              </div>
              <div class="input-wrap">
                <label class="input-label">确认密码</label>
                <input
                  v-model="confirmPassword"
                  type="password"
                  class="input"
                  placeholder="再次输入密码"
                  autocomplete="new-password"
                />
              </div>
            </template>

            <p v-if="error" class="error-text">{{ error }}</p>

            <button type="submit" class="btn-submit" :disabled="loading">
              <span v-if="loading" class="btn-submit-spinner" />
              <span v-else>{{ isLogin ? '登录' : '注册' }}</span>
            </button>
          </form>

          <p class="auth-footer">
            <router-link v-if="isLogin" to="/register" class="auth-link">没有账号？立即注册</router-link>
            <router-link v-else to="/login" class="auth-link">已有账号？去登录</router-link>
          </p>
        </div>
      </div>

      <router-link to="/home" class="auth-back">← 返回首页</router-link>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  overflow: hidden;
}

.auth-bg {
  position: absolute;
  inset: 0;
  background: transparent;
}

.auth-shape {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
  opacity: 0.5;
}
.auth-shape--1 { width: 280px; height: 280px; left: -8%; top: 10%; background: radial-gradient(circle, rgba(0,0,0,0.04) 0%, transparent 70%); }
.auth-shape--2 { width: 180px; height: 180px; right: 5%; top: 25%; background: radial-gradient(circle, rgba(0,0,0,0.03) 0%, transparent 70%); }
.auth-shape--3 { width: 120px; height: 120px; left: 15%; bottom: 20%; background: radial-gradient(circle, rgba(0,0,0,0.035) 0%, transparent 70%); }
.auth-shape--4 { width: 200px; height: 200px; right: -5%; bottom: -5%; background: radial-gradient(circle, rgba(0,0,0,0.04) 0%, transparent 70%); }
.auth-shape--5 { width: 80px;  height: 80px;  left: 50%; top: 15%; background: radial-gradient(circle, rgba(0,0,0,0.025) 0%, transparent 70%); }
.auth-shape--6 { width: 160px; height: 160px; right: 20%; bottom: 30%; background: radial-gradient(circle, rgba(0,0,0,0.03) 0%, transparent 70%); }

.success-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(250, 250, 250, 0.95);
  animation: fadeIn 0.3s ease;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.success-center {
  position: relative;
  margin-bottom: 1rem;
}

.success-particle {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  background: #0a0a0a;
  pointer-events: none;
}

.success-circle {
  position: relative;
  z-index: 1;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #0a0a0a;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.success-check {
  width: 44px;
  height: 44px;
  color: #fff;
}

.success-text {
  font-size: 1.125rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0;
}

.auth-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 420px;
}

.auth-card {
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.auth-card-inner {
  padding: 2rem 2rem 1.5rem;
}

.auth-tabs {
  position: relative;
  display: flex;
  gap: 0;
  margin-bottom: 1.75rem;
  background: #f5f5f5;
  border-radius: 12px;
  padding: 4px;
}

.auth-tab {
  flex: 1;
  position: relative;
  z-index: 1;
  padding: 0.6rem 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #525252;
  background: none;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: color 0.2s;
}

.auth-tab:hover {
  color: #0a0a0a;
}

.auth-tab--active {
  color: #0a0a0a;
}

.auth-tab-pill {
  position: absolute;
  top: 4px;
  left: 4px;
  height: calc(100% - 8px);
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  pointer-events: none;
  transition: width 0.2s, left 0.2s;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.input-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.input-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #525252;
}

.input {
  width: 100%;
  padding: 0.65rem 1rem;
  font-size: 0.9375rem;
  color: #0a0a0a;
  background: #fafafa;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  transition: border-color 0.2s, box-shadow 0.2s;
  box-sizing: border-box;
}

.input::placeholder {
  color: #a3a3a3;
}

.input:hover {
  border-color: #d4d4d4;
}

.input:focus {
  outline: none;
  border-color: #0a0a0a;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
}

.input-row {
  display: flex;
  gap: 0.5rem;
}

.input-row .input {
  flex: 1;
}

.btn-code {
  flex-shrink: 0;
  padding: 0.65rem 0.875rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #0a0a0a;
  background: #f5f5f5;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  cursor: pointer;
  white-space: nowrap;
}

.btn-code:hover {
  background: #e5e5e5;
}

.auth-switch-mode {
  margin: -0.25rem 0 0;
  padding: 0;
  font-size: 0.8125rem;
  color: #525252;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  align-self: flex-start;
}

.auth-switch-mode:hover {
  color: #0a0a0a;
}

.btn-submit {
  margin-top: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background: #0a0a0a;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
}

.btn-submit:hover:not(:disabled) {
  background: #262626;
  transform: translateY(-1px);
}

.btn-submit:disabled {
  opacity: 0.8;
  cursor: not-allowed;
}

.btn-submit-spinner {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.auth-footer {
  text-align: center;
  margin: 1.25rem 0 0;
  font-size: 0.875rem;
  color: #525252;
}

.auth-link {
  color: #0a0a0a;
  font-weight: 500;
  text-decoration: none;
}

.auth-link:hover {
  text-decoration: underline;
}

.auth-back {
  display: inline-block;
  margin-top: 1.5rem;
  font-size: 0.875rem;
  color: #525252;
  text-decoration: none;
  transition: color 0.2s;
}

.auth-back:hover {
  color: #0a0a0a;
}

.error-text {
  margin: 0;
  font-size: 0.8125rem;
  color: #dc2626;
  text-align: center;
}
</style>
