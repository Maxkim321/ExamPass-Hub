<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import api from '../utils/api'

const PAGE_SIZES = [6, 12, 24]
const searchQuery = ref('')
const filterSchool = ref('')
const filterMajor = ref('')
const filterGrade = ref('')
const filterSubject = ref('')
const showFilters = ref(false)
const currentPage = ref(1)
const pageSize = ref(6)
const loading = ref(false)
const materials = ref([])
const total = ref(0)

const schoolOptions = [
  { value: '', label: '全部学校' },
  { value: 'tsinghua', label: '清华大学' },
  { value: 'pku', label: '北京大学' },
  { value: 'zju', label: '浙江大学' },
  { value: 'fudan', label: '复旦大学' },
  { value: 'sjtu', label: '上海交通大学' },
  { value: 'nju', label: '南京大学' }
]

const majorOptions = [
  { value: '', label: '全部专业' },
  { value: 'cs', label: '计算机科学与技术' },
  { value: 'se', label: '软件工程' },
  { value: 'ee', label: '电子信息' },
  { value: 'me', label: '机械工程' },
  { value: 'econ', label: '经济学' },
  { value: 'math', label: '数学与应用数学' }
]

const gradeOptions = [
  { value: '', label: '全部年级' },
  { value: '1', label: '大一' },
  { value: '2', label: '大二' },
  { value: '3', label: '大三' },
  { value: '4', label: '大四' },
  { value: 'g1', label: '研一' },
  { value: 'g2', label: '研二' }
]

const subjectOptions = [
  { value: '', label: '全部科目' },
  { value: 'math1', label: '高等数学' },
  { value: 'math2', label: '线性代数' },
  { value: 'math3', label: '概率论与数理统计' },
  { value: 'english', label: '大学英语' },
  { value: 'ds', label: '数据结构' },
  { value: 'os', label: '操作系统' },
  { value: 'network', label: '计算机网络' }
]

function getSchoolLabel(val) {
  return schoolOptions.find((o) => o.value === val)?.label || val
}
function getMajorLabel(val) {
  return majorOptions.find((o) => o.value === val)?.label || val
}
function getGradeLabel(val) {
  return gradeOptions.find((o) => o.value === val)?.label || val
}
function getSubjectLabel(val) {
  return subjectOptions.find((o) => o.value === val)?.label || val
}

const hasActiveFilters = computed(() => {
  return filterSchool.value || filterMajor.value || filterGrade.value || filterSubject.value
})

const totalCount = computed(() => total.value)
const totalPages = computed(() => Math.max(1, Math.ceil(totalCount.value / pageSize.value)))
const paginatedMaterials = computed(() => materials.value)
const rangeText = computed(() => {
  if (totalCount.value === 0) return '0'
  const start = (currentPage.value - 1) * pageSize.value + 1
  const end = Math.min(currentPage.value * pageSize.value, totalCount.value)
  return `${start}–${end}`
})

async function fetchMaterials() {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value
    }
    if (searchQuery.value) params.search = searchQuery.value
    if (filterSchool.value) params.school = filterSchool.value
    if (filterMajor.value) params.major = filterMajor.value
    if (filterGrade.value) params.grade = filterGrade.value
    if (filterSubject.value) params.subject = filterSubject.value
    
    const result = await api.materials.getList(params)
    materials.value = result.materials
    total.value = result.total
  } catch (error) {
    console.error('获取资料列表失败:', error)
  } finally {
    loading.value = false
  }
}

watch([searchQuery, filterSchool, filterMajor, filterGrade, filterSubject], () => {
  currentPage.value = 1
  fetchMaterials()
}, { deep: true })

watch([currentPage, pageSize], () => {
  fetchMaterials()
})

function goToPage(p) {
  const page = Math.max(1, Math.min(p, totalPages.value))
  currentPage.value = page
}

function resetFilters() {
  filterSchool.value = ''
  filterMajor.value = ''
  filterGrade.value = ''
  filterSubject.value = ''
}

function clearSearch() {
  searchQuery.value = ''
}

async function handleDownload(material) {
  try {
    await api.materials.download(material.id)
  } catch (error) {
    console.error('下载失败:', error)
  }
}

onMounted(() => {
  fetchMaterials()
})
</script>

<template>
  <main class="materials-page">
    <header class="page-header">
      <h1 class="page-title">学习资料</h1>
      <p class="page-desc">搜索或按条件筛选，快速找到所需资料</p>
    </header>

    <div class="search-wrap">
      <span class="search-icon" aria-hidden="true">🔍</span>
      <input
        v-model="searchQuery"
        type="search"
        class="search-input"
        placeholder="搜索资料名称、学校、专业、科目…"
        autocomplete="off"
      />
      <button
        v-if="searchQuery"
        type="button"
        class="search-clear"
        aria-label="清空搜索"
        @click="clearSearch"
      >
        ×
      </button>
    </div>

    <div class="toolbar">
      <button
        type="button"
        class="filter-toggle"
        :class="{ 'filter-toggle--active': showFilters || hasActiveFilters }"
        @click="showFilters = !showFilters"
      >
        <span class="filter-toggle-icon">▼</span>
        筛选
        <span v-if="hasActiveFilters" class="filter-badge">{{ [filterSchool, filterMajor, filterGrade, filterSubject].filter(Boolean).length }}</span>
      </button>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="btn-text"
        @click="resetFilters"
      >
        清除筛选
      </button>
      <span class="result-count">
        <template v-if="totalCount > 0">第 {{ rangeText }} 条 / 共 <strong>{{ totalCount }}</strong> 份</template>
        <template v-else>共 0 份</template>
      </span>
      <label class="page-size-wrap">
        <span class="page-size-label">每页</span>
        <select v-model.number="pageSize" class="page-size-select">
          <option v-for="n in PAGE_SIZES" :key="n" :value="n">{{ n }}</option>
        </select>
        <span class="page-size-label">条</span>
      </label>
    </div>

    <Transition name="filters">
      <div v-show="showFilters" class="filters-panel">
        <div class="filters-grid">
          <label class="filter-item">
            <span class="filter-item-label">学校</span>
            <select v-model="filterSchool" class="filter-select">
              <option v-for="opt in schoolOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">专业</span>
            <select v-model="filterMajor" class="filter-select">
              <option v-for="opt in majorOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">年级</span>
            <select v-model="filterGrade" class="filter-select">
              <option v-for="opt in gradeOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">科目</span>
            <select v-model="filterSubject" class="filter-select">
              <option v-for="opt in subjectOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
        </div>
      </div>
    </Transition>

    <section class="content">
      <p v-if="totalCount === 0" class="empty-state">
        暂无符合条件的学习资料，试试调整关键词或筛选条件。
      </p>
      <template v-else>
        <ul class="card-list">
          <li
            v-for="item in paginatedMaterials"
            :key="item.id"
            class="card"
          >
          <div class="card-icon" :data-type="item.fileType">
            {{ item.fileType === 'pdf' ? '📄' : '📝' }}
          </div>
          <div class="card-main">
            <h3 class="card-title">{{ item.title }}</h3>
            <div class="card-tags">
              <span class="tag">{{ getSchoolLabel(item.school) }}</span>
              <span class="tag">{{ getMajorLabel(item.major) }}</span>
              <span class="tag">{{ getGradeLabel(item.grade) }}</span>
              <span class="tag">{{ getSubjectLabel(item.subject) }}</span>
            </div>
            <div class="card-meta">
              <span>{{ item.uploadTime }}</span>
              <span class="meta-dot">·</span>
              <span>下载 {{ item.downloads }}</span>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-download" @click="handleDownload(item)">下载</button>
          </div>
        </li>
        </ul>
        <div v-if="totalPages > 1" class="pagination">
          <button
            type="button"
            class="pagination-btn"
            :disabled="currentPage <= 1"
            aria-label="上一页"
            @click="goToPage(currentPage - 1)"
          >
            上一页
          </button>
          <div class="pagination-pages">
            <button
              v-for="p in totalPages"
              :key="p"
              type="button"
              class="pagination-num"
              :class="{ 'pagination-num--current': p === currentPage }"
              @click="goToPage(p)"
            >
              {{ p }}
            </button>
          </div>
          <button
            type="button"
            class="pagination-btn"
            :disabled="currentPage >= totalPages"
            aria-label="下一页"
            @click="goToPage(currentPage + 1)"
          >
            下一页
          </button>
        </div>
      </template>
    </section>
  </main>
</template>

<style scoped>
.materials-page {
  max-width: 52rem;
  margin: 0 auto;
  padding: 1.75rem 1.25rem 2.5rem;
  min-height: 100%;
}

.page-header {
  margin-bottom: 1.5rem;
}

.page-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #0a0a0a;
  margin: 0 0 0.25rem;
  letter-spacing: -0.02em;
}

.page-desc {
  font-size: 0.9375rem;
  color: #525252;
  margin: 0;
}

/* Search */
.search-wrap {
  position: relative;
  margin-bottom: 1rem;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
  opacity: 0.5;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.875rem 2.5rem 0.875rem 2.75rem;
  font-size: 1rem;
  color: #0a0a0a;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius-lg);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search-input::placeholder {
  color: #525252;
}

.search-input:hover {
  border-color: #525252;
}

.search-input:focus {
  outline: none;
  border-color: #0a0a0a;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
}

.search-clear {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  font-size: 1.25rem;
  line-height: 1;
  color: #525252;
  background: transparent;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
}

.search-clear:hover {
  color: #0a0a0a;
  background: #f5f5f5;
}

/* Toolbar */
.toolbar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
}

.filter-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #525252;
  background: #f5f5f5;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius);
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}

.filter-toggle:hover {
  color: #0a0a0a;
  border-color: #525252;
}

.filter-toggle--active {
  color: #0a0a0a;
  border-color: #0a0a0a;
  background: rgba(0, 0, 0, 0.08);
}

.filter-toggle-icon {
  font-size: 0.65rem;
  transition: transform 0.2s;
}

.filter-toggle--active .filter-toggle-icon {
  transform: rotate(180deg);
}

.filter-badge {
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  font-size: 0.75rem;
  line-height: 1.25rem;
  color: #fff;
  background: #0a0a0a;
  border-radius: 999px;
}

.btn-text {
  padding: 0.5rem 0.5rem;
  font-size: 0.875rem;
  color: #525252;
  background: none;
  border: none;
  cursor: pointer;
  text-decoration: none;
}

.btn-text:hover {
  color: #0a0a0a;
}

.result-count {
  margin-left: auto;
  font-size: 0.875rem;
  color: #525252;
}

.result-count strong {
  color: #0a0a0a;
  font-weight: 600;
}

.page-size-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.page-size-label {
  font-size: 0.8125rem;
  color: #525252;
}

.page-size-select {
  padding: 0.35rem 0.5rem;
  font-size: 0.875rem;
  color: #0a0a0a;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius);
  cursor: pointer;
}

.page-size-select:focus {
  outline: none;
  border-color: #0a0a0a;
}

/* Filters panel */
.filters-panel {
  padding: 1rem 0;
  margin-bottom: 0.5rem;
  border-top: 1px solid #e5e5e5;
}

.filters-enter-active,
.filters-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.filters-enter-from,
.filters-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
}

.filter-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.filter-item-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #525252;
}

.filter-select {
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  color: #0a0a0a;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius);
  cursor: pointer;
}

.filter-select:focus {
  outline: none;
  border-color: #0a0a0a;
}

/* Content */
.content {
  min-height: 180px;
}

.empty-state {
  text-align: center;
  font-size: 0.9375rem;
  color: #525252;
  padding: 3rem 1rem;
  margin: 0;
}

.card-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem 1rem;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.card:hover {
  border-color: #0a0a0a;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.card-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  background: #f5f5f5;
  border-radius: var(--radius);
  flex-shrink: 0;
}

.card-main {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0 0 0.35rem;
  line-height: 1.35;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  margin-bottom: 0.2rem;
}

.tag {
  font-size: 0.6875rem;
  color: #525252;
  padding: 0.15rem 0.4rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.card-meta {
  font-size: 0.75rem;
  color: #525252;
}

.meta-dot {
  margin: 0 0.35rem;
  opacity: 0.6;
}

.card-actions {
  flex-shrink: 0;
}

.btn-download {
  padding: 0.4rem 0.875rem;
  font-size: 0.8125rem;
}

/* Pagination */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid #e5e5e5;
}

.pagination-btn {
  padding: 0.4rem 0.75rem;
  font-size: 0.875rem;
  color: #0a0a0a;
  background: #f5f5f5;
  border: 1px solid #e5e5e5;
  border-radius: var(--radius);
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}

.pagination-btn:hover:not(:disabled) {
  color: #0a0a0a;
  border-color: #0a0a0a;
  background: rgba(0, 0, 0, 0.08);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-pages {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.pagination-num {
  min-width: 2rem;
  height: 2rem;
  padding: 0 0.35rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #525252;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius);
  cursor: pointer;
  transition: color 0.2s, background 0.2s, border-color 0.2s;
}

.pagination-num:hover {
  color: #0a0a0a;
  background: rgba(0, 0, 0, 0.08);
}

.pagination-num--current {
  color: #0a0a0a;
  background: rgba(0, 0, 0, 0.08);
  border-color: #0a0a0a;
  cursor: default;
}
</style>
