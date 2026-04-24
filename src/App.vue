<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isLoggedIn, logout } from './utils/auth'

const route = useRoute()
const router = useRouter()
const isAuthPage = computed(() => ['/', '/login', '/register'].includes(route.path))

const showDisclaimer = ref(false)
const hasCheckedDisclaimer = ref(false)

onMounted(() => {
  // 使用 sessionStorage 检查当前会话是否已接受免责声明
  // sessionStorage 在刷新页面时会保留，但在关闭标签页或浏览器后会清除
  const hasAcceptedInSession = sessionStorage.getItem('disclaimerAcceptedInSession')
  if (!hasAcceptedInSession) {
    showDisclaimer.value = true
  }
})

function acceptDisclaimer() {
  // 在当前会话中标记已接受
  sessionStorage.setItem('disclaimerAcceptedInSession', 'true')
  showDisclaimer.value = false
}

const navLinks = [
  { path: '/home', label: '首页' },
  { path: '/materials', label: '资料' },
  { path: '/practice', label: '刷题' },
  { path: '/messages', label: '消息' }
]

function handleLogout() {
  logout()
  router.push('/')
}
</script>

<template>
  <div class="global-background" aria-hidden="true"></div>

  <!-- 免责声明弹窗 -->
  <Transition name="fade">
    <div v-if="showDisclaimer" class="disclaimer-overlay">
      <div class="disclaimer-card">
        <div class="disclaimer-header">
          <h2>免责声明</h2>
        </div>
        <div class="disclaimer-content">
          <p>欢迎使用 ExamPass Hub。请阅读并理解以下声明：</p>
          <ol class="disclaimer-list">
            <li>资料由用户上传，平台不对其完整性或合法性负责。</li>
            <li>仅供个人学习研究参考，严禁用于任何商业用途。</li>
            <li>用户需自行承担使用资料可能带来的相关风险。</li>
          </ol>
          <div class="disclaimer-check-wrapper">
            <label class="disclaimer-checkbox">
              <input type="checkbox" v-model="hasCheckedDisclaimer" />
              <span class="checkbox-custom"></span>
              <span class="checkbox-label">我已阅读并同意上述所有条款</span>
            </label>
          </div>
        </div>
        <button 
          class="btn disclaimer-btn" 
          :class="{ 'btn-active': hasCheckedDisclaimer, 'btn-disabled': !hasCheckedDisclaimer }"
          :disabled="!hasCheckedDisclaimer"
          @click="acceptDisclaimer"
        >
          进入使用
        </button>
      </div>
    </div>
  </Transition>

  <template v-if="isAuthPage">
    <router-view />
  </template>
  <template v-else>
    <div class="layout">
      <header class="header">
        <router-link to="/home" class="logo">
          <img src="/images/logo.jpg" alt="ExamPass Hub" class="logo-img" />
          <span class="logo-text">ExamPass Hub</span>
        </router-link>
      <nav class="nav">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="nav-link"
          active-class="nav-link--active"
        >
          {{ link.label }}
        </router-link>
      </nav>
      <div class="header-actions">
        <template v-if="isLoggedIn">
          <router-link to="/profile" class="link">个人中心</router-link>
          <button @click="handleLogout" class="btn-logout">退出登录</button>
        </template>
        <template v-else>
          <router-link to="/login" class="link">登录</router-link>
          <router-link to="/register" class="btn btn-sm btn-primary">注册</router-link>
        </template>
      </div>
    </header>

    <div class="main">
      <router-view />
    </div>

    <footer class="footer">
      <div class="footer-inner">
        <span class="footer-brand">ExamPass Hub</span>
        <span class="footer-copy">大学生资料共享与刷题平台</span>
        <div class="footer-links">
          <router-link to="/about">关于我们</router-link>
          <router-link to="/instructions">使用说明</router-link>
          <span class="footer-email">反馈邮箱: support@exampasshub.com</span>
        </div>
      </div>
    </footer>
  </div>
  </template>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.5rem;
  background: #0a0a0a;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  letter-spacing: -0.02em;
}

.logo:hover {
  color: rgba(255, 255, 255, 0.85);
}

.logo-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: contain;
  background: #fff;
}

.logo-text {
  font-size: inherit;
  font-weight: inherit;
}

.nav {
  display: flex;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  border-radius: var(--radius);
  transition: color 0.2s, background 0.2s;
}

.nav-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.nav-link--active {
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.header .link {
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}

.header .link:hover {
  color: #fff;
}

.btn-logout {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.7);
  padding: 0.4rem 0.75rem;
  font-size: 0.875rem;
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border-color: #fff;
}

.header .btn-primary {
  background: #fff;
  color: #0a0a0a;
}

.header .btn-primary:hover {
  background: #f5f5f5;
  color: #0a0a0a;
}

.header-actions .btn-primary {
  padding: 0.5rem 1.25rem;
}

/* Disclaimer Modal Styles */
.disclaimer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.disclaimer-card {
  background: #fff;
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 26rem; /* 缩小宽度 */
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.disclaimer-header {
  margin-bottom: 1.25rem;
}

.disclaimer-header h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  margin: 0;
}

.disclaimer-content {
  text-align: left;
  margin-bottom: 1.5rem;
}

.disclaimer-content p {
  font-size: 1rem; /* 调大字号 */
  line-height: 1.6;
  color: #000; /* 设为纯黑 */
  font-weight: 500; /* 稍微加粗 */
  margin-bottom: 0.75rem;
}

.disclaimer-list {
  padding-left: 1.125rem;
  margin-bottom: 1.25rem;
}

.disclaimer-list li {
  font-size: 0.9375rem; /* 调大字号 */
  line-height: 1.6;
  color: #000; /* 设为纯黑 */
  margin-bottom: 0.5rem;
}

.disclaimer-check-wrapper {
  margin-top: 1.25rem;
  border-top: 1px solid #eee; /* 添加分割线，进一步分离正文和勾选区 */
  padding-top: 1rem;
}

.disclaimer-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
}

.disclaimer-checkbox input {
  display: none;
}

.checkbox-custom {
  width: 14px; /* 稍微调小 */
  height: 14px;
  border: 1px solid var(--border);
  border-radius: 3px;
  position: relative;
  transition: all 0.2s;
}

.disclaimer-checkbox input:checked + .checkbox-custom {
  background: #666; /* 勾选后使用较浅的黑色 */
  border-color: #666;
}

.disclaimer-checkbox input:checked + .checkbox-custom::after {
  content: '✓';
  color: #fff;
  font-size: 9px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.checkbox-label {
  font-size: 0.75rem; /* 调小字号 */
  font-weight: 400;
  color: #888; /* 设为浅色 */
}

.disclaimer-btn {
  width: 100%;
  padding: 0.75rem;
  font-weight: 700;
  font-size: 0.875rem;
  border-radius: var(--radius);
  transition: all 0.2s;
}

.btn-disabled {
  background: #f5f5f5;
  color: #999;
  border: 1px solid #eee;
  cursor: not-allowed;
}

.btn-active {
  background: #000;
  color: #fff;
  border: 1px solid #000;
  cursor: pointer;
}

.btn-active:hover {
  opacity: 0.9;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.main {
  flex: 1;
}

/* Footer */
.footer {
  background: #FFFFFF;
  padding: 2.5rem 1.5rem;
  border-top: 1px solid var(--border);
}

.footer-inner {
  max-width: 80rem;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-brand {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text);
}

.footer-copy {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.footer-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}

.footer-links a:hover {
  text-decoration: underline;
}

.footer-email {
  color: var(--text-muted);
  font-size: 0.875rem;
  user-select: all;
}
</style>
