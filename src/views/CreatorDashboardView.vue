<script setup>
import { ref, onMounted, computed } from 'vue'
import gsap from 'gsap'

// 模拟创作者数据
const stats = ref({
  totalUploads: 8,
  totalViews: 1250,
  totalDownloads: 486,
  totalFavorites: 124
})

// 模拟最近 7 天的下载趋势数据
const trendData = ref([
  { date: '03-17', count: 45 },
  { date: '03-18', count: 52 },
  { date: '03-19', count: 38 },
  { date: '03-20', count: 65 },
  { date: '03-21', count: 48 },
  { date: '03-22', count: 72 },
  { date: '03-23', count: 55 }
])

// 计算图表高度比例
const maxTrend = computed(() => Math.max(...trendData.value.map(d => d.count)))

// 模拟上传的资料列表
const myUploads = ref([
  { id: 1, title: '高数上册期末复习笔记', views: 420, downloads: 156, favorites: 45, status: '已发布', time: '2025-01-08' },
  { id: 2, title: '线性代数习题解析', views: 310, downloads: 98, favorites: 28, status: '已发布', time: '2025-01-05' },
  { id: 3, title: '数据结构期末试卷', views: 250, downloads: 85, favorites: 22, status: '审核中', time: '2025-03-22' },
  { id: 4, title: '操作系统知识点总结', views: 180, downloads: 72, favorites: 18, status: '已发布', time: '2025-03-21' }
])

const dashboardRef = ref(null)
const chartBars = ref([])

// 计算折线图路径
const linePath = computed(() => {
  if (trendData.value.length < 2) return ''
  const width = 100 / (trendData.value.length - 1)
  return trendData.value.map((item, i) => {
    const x = i * width
    const y = 100 - (item.count / maxTrend.value) * 100
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
  }).join(' ')
})

onMounted(() => {
  if (dashboardRef.value) {
    gsap.fromTo('.stat-card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' })
    gsap.fromTo('.chart-container', { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.3, ease: 'back.out(1.1)' })
    gsap.fromTo('.table-section', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.5, ease: 'power2.out' })
    gsap.fromTo('.chart-line-path', { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1.5, delay: 0.8, ease: 'power2.inOut' })
  }
  
  // 图表动画
  chartBars.value.forEach((bar, i) => {
    const targetHeight = (trendData.value[i].count / maxTrend.value) * 100
    gsap.fromTo(bar, { height: 0 }, { height: `${targetHeight}%`, duration: 1, delay: 0.6 + i * 0.1, ease: 'power3.out' })
  })
})
</script>

<template>
  <div ref="dashboardRef" class="dashboard-page">
    <header class="dashboard-header">
      <div class="header-left">
        <router-link to="/profile" class="back-btn">← 个人中心</router-link>
        <h1 class="dashboard-title">创作者中心</h1>
      </div>
      <button class="btn btn-primary">上传新资料</button>
    </header>

    <!-- 数据概览 -->
    <section class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">总发布资料</span>
        <div class="stat-value">{{ stats.totalUploads }}</div>
        <div class="stat-trend">较上月 +2</div>
      </div>
      <div class="stat-card">
        <span class="stat-label">总点击量</span>
        <div class="stat-value">{{ stats.totalViews }}</div>
        <div class="stat-trend">较上月 +15%</div>
      </div>
      <div class="stat-card">
        <span class="stat-label">总下载次数</span>
        <div class="stat-value">{{ stats.totalDownloads }}</div>
        <div class="stat-trend">较上月 +12%</div>
      </div>
      <div class="stat-card">
        <span class="stat-label">被收藏次数</span>
        <div class="stat-value">{{ stats.totalFavorites }}</div>
        <div class="stat-trend">较上月 +8%</div>
      </div>
    </section>

    <!-- 图形化报表 -->
    <section class="chart-section">
      <div class="chart-container">
        <h2 class="section-subtitle">下载趋势 (近 7 天)</h2>
        <div class="chart-body">
          <div class="chart-y-axis">
            <span>{{ maxTrend }}</span>
            <span>{{ Math.round(maxTrend / 2) }}</span>
            <span>0</span>
          </div>
          <div class="chart-main">
            <!-- SVG 折线 -->
            <svg class="chart-line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path 
                class="chart-line-path" 
                :d="linePath" 
                fill="none" 
                stroke="var(--accent)" 
                stroke-width="2" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                stroke-dasharray="1000"
              />
            </svg>
            <div v-for="(item, index) in trendData" :key="index" class="chart-column">
              <div class="chart-bar-wrap">
                <div 
                  ref="chartBars" 
                  class="chart-bar" 
                  :title="`${item.date}: ${item.count}次下载`"
                >
                  <span class="bar-tooltip">{{ item.count }}</span>
                </div>
              </div>
              <span class="chart-date">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 资料详情表格 -->
    <section class="table-section">
      <h2 class="section-subtitle">我的资料管理</h2>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>资料名称</th>
              <th>发布日期</th>
              <th>点击量</th>
              <th>下载量</th>
              <th>收藏量</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in myUploads" :key="item.id">
              <td class="td-title">{{ item.title }}</td>
              <td>{{ item.time }}</td>
              <td>{{ item.views }}</td>
              <td>{{ item.downloads }}</td>
              <td>{{ item.favorites }}</td>
              <td>
                <span class="status-badge" :class="item.status === '已发布' ? 'status-active' : 'status-pending'">
                  {{ item.status }}
                </span>
              </td>
              <td>
                <button class="action-btn">编辑</button>
                <button class="action-btn delete">下架</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dashboard-page {
  max-width: 72rem;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.back-btn {
  font-size: 0.875rem;
  color: var(--text-muted);
  text-decoration: none;
}

.back-btn:hover {
  color: var(--accent);
}

.dashboard-title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

/* Stats Cards */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.stat-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-muted);
  font-weight: 600;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  margin: 0.5rem 0;
  color: var(--accent);
}

.stat-trend {
  font-size: 0.75rem;
  color: #10b981;
  font-weight: 500;
}

/* Chart Styles */
.chart-section {
  margin-bottom: 2.5rem;
}

.chart-container {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.section-subtitle {
  font-size: 1.125rem;
  font-weight: 700;
  margin: 0 0 1.5rem;
}

.chart-body {
  display: flex;
  height: 240px;
  gap: 1.5rem;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: var(--text-muted);
  font-size: 0.75rem;
  padding-bottom: 2rem;
}

.chart-main {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  padding-bottom: 2rem;
  position: relative;
}

.chart-line-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
  padding: 0 16px; /* 对应每个 column 的居中位置偏移 */
  box-sizing: border-box;
}

.chart-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.chart-bar-wrap {
  width: 32px;
  height: 100%;
  display: flex;
  align-items: flex-end;
  position: relative;
}

.chart-bar {
  width: 100%;
  background: var(--accent);
  border-radius: 4px 4px 0 0;
  position: relative;
  cursor: pointer;
  transition: opacity 0.2s;
}

.chart-bar:hover {
  opacity: 0.8;
}

.bar-tooltip {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
}

.chart-date {
  position: absolute;
  bottom: -2rem;
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* Table Styles */
.table-section {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.data-table th {
  text-align: left;
  padding: 1rem;
  border-bottom: 2px solid var(--bg-soft);
  color: var(--text-muted);
  font-weight: 600;
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid var(--bg-soft);
}

.td-title {
  font-weight: 600;
  color: var(--accent);
  max-width: 240px;
}

.status-badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.625rem;
  border-radius: 100px;
  font-weight: 600;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-pending {
  background: #fef9c3;
  color: #854d0e;
}

.action-btn {
  background: none;
  border: none;
  color: var(--accent);
  font-weight: 600;
  font-size: 0.875rem;
  margin-right: 1rem;
  cursor: pointer;
}

.action-btn.delete {
  color: #ef4444;
}

.action-btn:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .chart-bar-wrap {
    width: 20px;
  }
  .data-table {
    min-width: 600px;
  }
}
</style>
