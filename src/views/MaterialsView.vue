
<script setup>
import { computed, onMounted, watch, ref } from 'vue'
import { materialsAPI } from '../api'
import { useMaterialsFilter } from '../composables/useMaterialsFilter'
import MaterialCard from '../components/MaterialCard.vue'

const filter = useMaterialsFilter()

const materials = computed(() => filter.materials)
const total = computed(() => filter.total)
const loading = computed(() => filter.loading)

const hasActiveFilters = computed(() => filter.hasActiveFilters)

const totalCount = computed(() => total.value)
const totalPages = computed(() => filter.totalPages)
const rangeText = computed(() => filter.rangeText)

const searchQuery = computed(() => filter.searchQuery)
const showFilters = ref(false)
const filterSchool = computed(() => filter.filterSchool)
const filterMajor = computed(() => filter.filterMajor)
const filterGrade = computed(() => filter.filterGrade)
const filterSubject = computed(() => filter.filterSubject)
const currentPage = computed(() => filter.currentPage)
const pageSize = computed(() => filter.pageSize)

const PAGE_SIZES = filter.PAGE_SIZES
const schoolOptions = filter.schoolOptions
const majorOptions = filter.majorOptions
const gradeOptions = filter.gradeOptions
const subjectOptions = filter.subjectOptions

async function fetchMaterials() {
  await filter.fetchMaterials()
}

function goToPage(p) {
  filter.goToPage(p)
}

function resetFilters() {
  filter.resetFilters()
}

function clearSearch() {
  filter.clearSearch()
}

async function handleDownload(material) {
  try {
    await materialsAPI.download(material.id)
  } catch (error) {
    console.error('下载失败:', error)
  }
}

watch([filter.searchQuery, filter.filterSchool, filter.filterMajor, filter.filterGrade, filter.filterSubject], () => {
  filter.resetPagination()
  fetchMaterials()
})

watch([filter.currentPage, filter.pageSize], () => {
  fetchMaterials()
})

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
        v-model="filter.searchQuery"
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
        <span v-if="hasActiveFilters" class="filter-badge">
          {{ [filter.filterSchool, filter.filterMajor, filter.filterGrade, filter.filterSubject].filter(Boolean).length }}
        </span>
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
            <select v-model="filter.filterSchool" class="filter-select">
              <option v-for="opt in schoolOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">专业</span>
            <select v-model="filter.filterMajor" class="filter-select">
              <option v-for="opt in majorOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">年级</span>
            <select v-model="filter.filterGrade" class="filter-select">
              <option v-for="opt in gradeOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="filter-item">
            <span class="filter-item-label">科目</span>
            <select v-model="filter.filterSubject" class="filter-select">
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
          <li v-for="item in materials" :key="item.id" class="card">
            <MaterialCard :material="item" @download="handleDownload" />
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
  border-radius: 0.75rem;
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
  border-radius: 0.75rem;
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
  border-radius: 0.75rem;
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
  border-radius: 0.75rem;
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
  border-radius: 0.75rem;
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
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 0;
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
  border-radius: 0.75rem;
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
  border-radius: 0.75rem;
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
