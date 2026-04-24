<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const contentRef = ref(null)

onMounted(() => {
  if (contentRef.value) {
    const sections = contentRef.value.querySelectorAll('.about-section')
    gsap.fromTo(sections, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' }
    )
  }
})
</script>

<template>
  <div class="about-page" ref="contentRef">
    <header class="about-header about-section">
      <h1 class="about-title">我们的故事</h1>
      <div class="title-underline"></div>
    </header>

    <section class="about-section card">
      <h2 class="section-title">创建初心</h2>
      <p class="section-text">
        ExamPass Hub 的诞生源于一个简单的想法：<strong>让知识在校园里自由流动</strong>。
      </p>
      <p class="section-text">
        我们曾看到无数优秀的学长学姐在毕业时，将积攒四年的宝贵笔记、真题、总结付之一炬或当做废品处理；我们也曾看到学弟学妹们为了找一份靠谱的复习资料在各大群聊中苦苦寻觅。
      </p>
      <p class="section-text">
        这种信息的不对称和知识的流失让我们感到惋惜。于是，我们决定搭建这个平台，让每一份努力都能被传承，让每一次复习都能更有底气。
      </p>
    </section>

    <section class="about-section card">
      <h2 class="section-title">给同学们的话</h2>
      <div class="quote-box">
        <p class="quote-text">
          "大学不只是为了那一纸文凭，更是为了学会如何学习，以及如何与志同道合的人一起成长。"
        </p>
      </div>
      <p class="section-text">
        亲爱的同学们，考试只是检验阶段性学习的手段，而不是终点。在 ExamPass Hub，我们希望你不仅能找到通往高分的捷径，更能在这里感受到互助的温暖。
      </p>
      <p class="section-text">
        当你在这里下载资料时，请记得感谢那位无私分享的同学；当你学有余力时，也请将你的心得总结上传，因为你的随手分享，可能会照亮另一个人的备考之路。
      </p>
    </section>

    <section class="about-section card">
      <h2 class="section-title">我们的使命</h2>
      <ul class="mission-list">
        <li><strong>高效</strong>：通过精准的筛选与搜索，节省寻找资料的时间。</li>
        <li><strong>共享</strong>：打破信息孤岛，建立校园知识共享共同体。</li>
        <li><strong>成长</strong>：通过刷题与交流，不断提升自我核心竞争力。</li>
      </ul>
    </section>

    <div class="about-footer about-section">
      <router-link to="/home" class="btn btn-outline">回到首页</router-link>
      <div class="contact-info">
        <span class="contact-label">加入我们请发送邮件至：</span>
        <span class="contact-email">hr@exampasshub.com</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 48rem;
  margin: 0 auto;
  padding: 4rem 1.5rem;
}

.about-header {
  text-align: center;
  margin-bottom: 4rem;
}

.about-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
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

.section-text strong {
  color: var(--text);
}

.quote-box {
  border-left: 4px solid var(--accent);
  padding: 1rem 1.5rem;
  background: var(--bg-soft);
  margin-bottom: 1.5rem;
  border-radius: 0 var(--radius) var(--radius) 0;
}

.quote-text {
  font-style: italic;
  color: var(--text);
  font-weight: 500;
  margin: 0;
}

.mission-list {
  list-style: none;
  padding: 0;
}

.mission-list li {
  margin-bottom: 1rem;
  font-size: 1.05rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mission-list li::before {
  content: "•";
  color: var(--accent);
  font-weight: bold;
}

.about-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  margin-top: 3rem;
}

.contact-info {
  background: var(--bg-soft);
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  text-align: center;
}

.contact-label {
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-right: 0.5rem;
}

.contact-email {
  font-weight: 600;
  color: var(--accent);
  user-select: all;
}

@media (max-width: 640px) {
  .about-page {
    padding: 2.5rem 1rem;
  }
  
  .about-title {
    font-size: 2rem;
  }
  
  .card {
    padding: 1.5rem;
  }
}
</style>
