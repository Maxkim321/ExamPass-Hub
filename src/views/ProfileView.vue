<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import gsap from 'gsap'
import api from '../utils/api'
import { currentUser, updateUser, logout, isLoggedIn } from '../utils/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref('favorites')
const showUploadModal = ref(false)
const showAvatarModal = ref(false)

// 头像分页逻辑
const avatarPageSize = 8
const currentAvatarPage = ref(1)

const availableAvatars = [
  '/images/1770745122095.png',
  '/images/1770745123475.png',
  '/images/1770745123628.png',
  '/images/1770745125409.png',
  '/images/1770745499156.png',
  '/images/1770745501013.png',
  '/images/1770745508279.png',
  '/images/1770745511234.png',
  '/images/1770745739102.png',
  '/images/1770745780018.png',
  '/images/1770745781928.png',
  '/images/1770745784955.png',
  '/images/1770746001616.png',
  '/images/1770746057318.png',
  '/images/1770746058989.png',
  '/images/1770746064457.png',
  '/images/1770746066260.png',
  '/images/1770746143479.png',
  '/images/1770746143847.png',
  '/images/1770746144602.png',
  '/images/1770746193357.png',
  '/images/1770746195798.png',
  '/images/1770746197330.png',
  '/images/1770746247198.png',
  '/images/1770746250754.png',
  '/images/1770746254968.png',
  '/images/1770746257787.png',
  '/images/1770746483636.png',
  '/images/1770746485429.png',
  '/images/1770746493341.png',
  '/images/1770746497357.png',
  '/images/1770746776540.png',
  '/images/1770746777506.png',
  '/images/1770788419915.png',
  '/images/1770788426985.png',
  '/images/1770788430155.png',
  '/images/IMG_20260211_013432.jpg'
]

const totalAvatarPages = computed(() => Math.ceil(availableAvatars.length / avatarPageSize))
const paginatedAvatars = computed(() => {
  const start = (currentAvatarPage.value - 1) * avatarPageSize
  return availableAvatars.slice(start, start + avatarPageSize)
})

function nextAvatarPage() {
  if (currentAvatarPage.value < totalAvatarPages.value) {
    currentAvatarPage.value++
  }
}

function prevAvatarPage() {
  if (currentAvatarPage.value > 1) {
    currentAvatarPage.value--
  }
}

const user = computed(() => currentUser.value || {
  name: '用户',
  email: '',
  avatar: availableAvatars[0],
  joinDate: '2025-01-01'
})

async function selectAvatar(url) {
  try {
    await api.auth.updateMe({ avatar: url })
    updateUser({ avatar: url })
    showAvatarModal.value = false
  } catch (error) {
    console.error('更新头像失败:', error)
  }
}

const favorites = ref([])
const history = ref([])
const downloads = ref([])
const loading = ref({ favorites: false, history: false, downloads: false })

async function fetchFavorites() {
  loading.value.favorites = true
  try {
    const result = await api.profile.getFavorites()
    favorites.value = result.materials.map(m => ({
      id: m.id,
      title: m.title,
      school: m.school,
      subject: m.subject,
      time: new Date(m.createdAt).toLocaleDateString(),
      type: m.fileType
    }))
  } catch (error) {
    console.error('获取收藏列表失败:', error)
  } finally {
    loading.value.favorites = false
  }
}

async function fetchHistory() {
  loading.value.history = true
  try {
    const result = await api.profile.getHistory()
    history.value = result.materials.map(m => ({
      id: m.id,
      title: m.title,
      school: m.school,
      subject: m.subject,
      time: new Date(m.createdAt).toLocaleDateString(),
      type: m.fileType
    }))
  } catch (error) {
    console.error('获取浏览记录失败:', error)
  } finally {
    loading.value.history = false
  }
}

async function fetchDownloads() {
  loading.value.downloads = true
  try {
    const result = await api.profile.getDownloads()
    downloads.value = result.materials.map(m => ({
      id: m.id,
      title: m.title,
      school: m.school,
      subject: m.subject,
      time: new Date(m.createdAt).toLocaleDateString(),
      type: m.fileType
    }))
  } catch (error) {
    console.error('获取下载记录失败:', error)
  } finally {
    loading.value.downloads = false
  }
}

async function removeFavorite(materialId) {
  try {
    await api.profile.removeFavorite(materialId)
    favorites.value = favorites.value.filter(f => f.id !== materialId)
  } catch (error) {
    console.error('取消收藏失败:', error)
  }
}

async function handleDownload(materialId) {
  try {
    await api.materials.download(materialId)
  } catch (error) {
    console.error('下载失败:', error)
  }
}

const uploadForm = ref({
  title: '',
  school: '',
  major: '',
  grade: '',
  subject: '',
  file: null
})

async function handleUpload() {
  try {
    const formData = new FormData()
    formData.append('title', uploadForm.value.title)
    formData.append('school', uploadForm.value.school)
    formData.append('major', uploadForm.value.major)
    formData.append('grade', uploadForm.value.grade)
    formData.append('subject', uploadForm.value.subject)
    if (uploadForm.value.file) {
      formData.append('file', uploadForm.value.file)
    }
    
    await api.materials.upload(formData)
    showUploadModal.value = false
    uploadForm.value = { title: '', school: '', major: '', grade: '', subject: '', file: null }
    alert('资料上传成功！审核后将公开展示。您可以在创作者中心查看详细数据。')
  } catch (error) {
    console.error('上传失败:', error)
    alert('上传失败，请重试')
  }
}

const profileCard = ref(null)
const tabsRef = ref(null)

watch(activeTab, (newTab) => {
  if (newTab === 'favorites') fetchFavorites()
  else if (newTab === 'history') fetchHistory()
  else if (newTab === 'downloads') fetchDownloads()
})

onMounted(() => {
  if (!isLoggedIn.value) {
    router.push('/login')
    return
  }
  
  if (profileCard.value) {
    gsap.fromTo(profileCard.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
  }
  if (tabsRef.value) {
    gsap.fromTo(tabsRef.value.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, delay: 0.2 })
  }
  fetchFavorites()
})
</script>

<template>
  <div class="profile-page">
    <!-- 用户信息卡片 -->
    <section ref="profileCard" class="user-card">
      <div class="user-info">
        <div class="avatar-container" @click="showAvatarModal = true">
          <img :src="user.avatar" alt="头像" class="user-avatar" />
          <div class="avatar-overlay">
            <span>更换</span>
          </div>
        </div>
        <div class="user-details">
          <h1 class="user-name">{{ user.name }}</h1>
          <p class="user-email">{{ user.email }}</p>
          <p class="user-meta">加入于 {{ user.joinDate }}</p>
        </div>
      </div>
      <div class="user-actions">
        <router-link to="/creator-dashboard" class="btn btn-outline">创作者中心</router-link>
        <button class="btn btn-primary" @click="showUploadModal = true">
          <span class="btn-icon">＋</span> 上传资料
        </button>
      </div>
    </section>

    <!-- 头像选择弹窗 -->
    <Transition name="fade">
      <div v-if="showAvatarModal" class="modal-overlay" @click.self="showAvatarModal = false">
        <div class="modal-card avatar-modal">
          <div class="modal-header">
            <h2>选择头像</h2>
            <button class="close-btn" @click="showAvatarModal = false">×</button>
          </div>
          <div class="avatar-grid">
            <div 
              v-for="url in paginatedAvatars" 
              :key="url" 
              class="avatar-option"
              :class="{ active: user.avatar === url }"
              @click="selectAvatar(url)"
            >
              <img :src="url" alt="头像选项" />
            </div>
          </div>
          <!-- 分页控制 -->
          <div class="avatar-pagination">
            <button 
              class="page-btn" 
              :disabled="currentAvatarPage === 1" 
              @click="prevAvatarPage"
            >
              上一页
            </button>
            <span class="page-info">{{ currentAvatarPage }} / {{ totalAvatarPages }}</span>
            <button 
              class="page-btn" 
              :disabled="currentAvatarPage === totalAvatarPages" 
              @click="nextAvatarPage"
            >
              下一页
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 选项卡导航 -->
    <nav ref="tabsRef" class="profile-tabs">
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'favorites' }" 
        @click="activeTab = 'favorites'"
      >
        我的收藏
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'history' }" 
        @click="activeTab = 'history'"
      >
        浏览记录
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'downloads' }" 
        @click="activeTab = 'downloads'"
      >
        已下载
      </button>
    </nav>

    <!-- 内容列表 -->
    <div class="tab-content">
      <div v-if="activeTab === 'favorites'" class="card-grid">
        <div v-for="item in favorites" :key="item.id" class="item-card">
          <div class="item-icon">{{ item.type === 'pdf' ? '📄' : '📝' }}</div>
          <div class="item-info">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-meta">{{ item.school }} · {{ item.subject }}</p>
          </div>
          <button class="item-action" @click="removeFavorite(item.id)">移除</button>
        </div>
        <p v-if="favorites.length === 0" class="empty-text">暂无收藏资料</p>
      </div>

      <div v-if="activeTab === 'history'" class="card-grid">
        <div v-for="item in history" :key="item.id" class="item-card">
          <div class="item-icon">{{ item.type === 'pdf' ? '📄' : '📝' }}</div>
          <div class="item-info">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-meta">{{ item.school }} · {{ item.subject }}</p>
          </div>
          <span class="item-time">{{ item.time }}</span>
        </div>
        <p v-if="history.length === 0" class="empty-text">暂无浏览记录</p>
      </div>

      <div v-if="activeTab === 'downloads'" class="card-grid">
        <div v-for="item in downloads" :key="item.id" class="item-card">
          <div class="item-icon">{{ item.type === 'pdf' ? '📄' : '📝' }}</div>
          <div class="item-info">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-meta">{{ item.school }} · {{ item.subject }}</p>
          </div>
          <button class="btn btn-sm btn-outline" @click="handleDownload(item.id)">再次下载</button>
        </div>
        <p v-if="downloads.length === 0" class="empty-text">暂无下载记录</p>
      </div>
    </div>

    <!-- 上传弹窗 -->
    <Transition name="fade">
      <div v-if="showUploadModal" class="modal-overlay" @click.self="showUploadModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h2>上传资料</h2>
            <button class="close-btn" @click="showUploadModal = false">×</button>
          </div>
          <form class="upload-form" @submit.prevent="handleUpload">
            <div class="form-group">
              <label>资料标题</label>
              <input v-model="uploadForm.title" type="text" placeholder="例如：高等数学期末复习笔记" required />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>所属学校</label>
                <input v-model="uploadForm.school" type="text" placeholder="学校名称" required />
              </div>
              <div class="form-group">
                <label>所属科目</label>
                <input v-model="uploadForm.subject" type="text" placeholder="如：线性代数" required />
              </div>
            </div>
            <div class="form-group">
              <label>选择文件</label>
              <div class="file-input-wrapper">
                <input type="file" @change="e => uploadForm.file = e.target.files[0]" />
                <div class="file-dummy">
                  {{ uploadForm.file ? uploadForm.file.name : '点击或拖拽文件到此处' }}
                </div>
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-full">立即上传</button>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.profile-page {
  max-width: 60rem;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.user-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.user-actions {
  display: flex;
  gap: 1rem;
}

.avatar-container {
  position: relative;
  width: 80px;
  height: 80px;
  cursor: pointer;
  border-radius: 50%;
  overflow: hidden;
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.2s;
}

.avatar-container:hover .avatar-overlay {
  opacity: 1;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--bg-soft);
}

.user-name {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.25rem;
}

.user-email {
  color: var(--text-muted);
  margin: 0 0 0.5rem;
}

.user-meta {
  font-size: 0.875rem;
  color: #999;
  margin: 0;
}

.profile-tabs {
  display: flex;
  gap: 1.5rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.5rem;
}

.tab-btn {
  background: none;
  border: none;
  padding: 0.75rem 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
}

.tab-btn:hover {
  color: var(--accent);
}

.tab-btn.active {
  color: var(--accent);
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
}

.card-grid {
  display: grid;
  gap: 1rem;
}

.item-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.2s, box-shadow 0.2s;
}

.item-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.item-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  background: var(--bg-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.item-info {
  flex: 1;
}

.item-title {
  font-size: 1rem;
  margin: 0 0 0.25rem;
  font-weight: 600;
}

.item-meta {
  font-size: 0.875rem;
  color: var(--text-muted);
  margin: 0;
}

.item-action {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 0.875rem;
  cursor: pointer;
}

.item-time {
  font-size: 0.875rem;
  color: #999;
}

.empty-text {
  text-align: center;
  padding: 3rem;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.5);
  border-radius: var(--radius);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal-card {
  background: #fff;
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 32rem;
  padding: 2rem;
  position: relative;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.avatar-modal {
  max-width: 28rem;
}

.avatar-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 1rem;
  padding: 1rem 0;
}

.avatar-option {
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid transparent;
  transition: transform 0.2s, border-color 0.2s;
}

.avatar-option:hover {
  transform: scale(1.05);
  border-color: var(--border);
}

.avatar-option.active {
  border-color: var(--accent);
}

.avatar-option img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

.page-btn {
  background: none;
  border: 1px solid var(--border);
  padding: 0.5rem 1rem;
  border-radius: var(--radius);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text);
}

.page-btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--bg-soft);
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  color: var(--text-muted);
  cursor: pointer;
}

.upload-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
}

.form-group input {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-size: 1rem;
}

.file-input-wrapper {
  position: relative;
  height: 100px;
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: border-color 0.2s;
}

.file-input-wrapper:hover {
  border-color: var(--accent);
}

.file-input-wrapper input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  width: 100%;
}

.file-dummy {
  color: var(--text-muted);
  font-size: 0.875rem;
  text-align: center;
  padding: 1rem;
}

.btn-full {
  width: 100%;
  padding: 0.875rem;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
