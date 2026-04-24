<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const contentRef = ref(null)

onMounted(() => {
  if (contentRef.value) {
    const sections = contentRef.value.querySelectorAll('.instruction-section')
    gsap.fromTo(sections, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' }
    )
  }
})
</script>

<template>
  <div class="instructions-page" ref="contentRef">
    <header class="instructions-header instruction-section">
      <h1 class="instructions-title">使用说明</h1>
      <p class="instructions-subtitle">欢迎来到 ExamPass Hub！为了帮助您快速上手，请阅读以下指南。</p>
      <div class="title-underline"></div>
    </header>

    <section class="instruction-section card">
      <h2 class="section-title">1. 查找与下载资料</h2>
      <p class="section-text">
        您可以通过首页的搜索框或顶部的“资料”导航栏进入资料中心。我们提供了多维度筛选功能，您可以根据学校、专业、科目等快速定位所需文件。
      </p>
      <div class="feature-highlight">
        <p><strong>核心功能</strong>：点击资料卡片即可预览详情，并找到下载按钮。所有资料均由用户上传，我们鼓励高质量的分享。</p>
      </div>
    </section>

    <section class="instruction-section card">
      <h2 class="section-title">2. 注册与登录</h2>
      <p class="section-text">
        点击页面右上角的“注册”按钮，填写基本信息即可成为 ExamPass Hub 的一员。注册后，您将拥有个人中心，并可以享受更多功能。
      </p>
      <ul class="feature-list">
        <li><strong>个人中心</strong>：收藏您感兴趣的资料，查看浏览历史和下载记录。</li>
        <li><strong>上传资料</strong>：分享您的学习笔记，为社区做出贡献。</li>
        <li><strong>修改头像</strong>：在个人中心点击头像，即可从我们的图库中选择您喜欢的图片作为新头像。</li>
      </ul>
    </section>

    <section class="instruction-section card">
      <h2 class="section-title">3. 上传与管理资料</h2>
      <p class="section-text">
        登录后，在个人中心点击“上传资料”按钮，即可进入上传页面。请尽可能完整地填写资料信息，以便其他同学能更快地找到它。
      </p>
      <div class="feature-highlight">
        <p><strong>创作者中心</strong>：成功上传资料后，您可以在“创作者中心”查看您所有资料的数据统计，包括点击量、下载量和收藏次数，并以图表形式直观展示。</p>
      </div>
    </section>

    <section class="instruction-section card">
      <h2 class="section-title">4. 反馈与联系</h2>
      <p class="section-text">
        如果您在使用过程中遇到任何问题，或有宝贵的建议，可以通过页脚的“反馈邮箱”联系我们。如果您有兴趣加入我们的团队，共同建设这个平台，可以通过“关于我们”页面底部的邮箱与我们取得联系。
      </p>
    </section>

    <div class="instructions-footer instruction-section">
      <router-link to="/home" class="btn btn-primary">开始探索</router-link>
    </div>
  </div>
</template>

<style scoped>
.instructions-page {
  max-width: 48rem;
  margin: 0 auto;
  padding: 4rem 1.5rem;
}

.instructions-header {
  text-align: center;
  margin-bottom: 4rem;
}

.instructions-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 0.5rem;
}

.instructions-subtitle {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.title-underline {
  width: 60px;
  height: 4px;
  background: var(--accent);
  margin: 0 auto;
  border-radius: 2px;
}

.card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--accent);
}

.section-text {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text-muted);
  margin-bottom: 1.25rem;
}

.feature-highlight {
  border-left: 4px solid var(--accent);
  padding: 1rem 1.5rem;
  background: var(--bg-soft);
  margin: 1.5rem 0;
  border-radius: 0 var(--radius) var(--radius) 0;
}

.feature-highlight p {
  margin: 0;
  color: var(--text);
}

.feature-list {
  list-style-type: disc;
  padding-left: 20px;
  color: var(--text-muted);
}

.feature-list li {
  margin-bottom: 0.75rem;
  line-height: 1.7;
}

.instructions-footer {
  text-align: center;
  margin-top: 3rem;
}
</style>
