<template>
  <div class="home-portal">
    <!-- Purpose Section -->
    <section class="home-portal__section" id="purpose" aria-labelledby="purpose-title">
      <p class="home-portal__eyebrow">{{ t.eyebrow }}</p>
      <div class="home-portal__grid">
        <h2 id="purpose-title" class="home-portal__heading">{{ t.purposeTitle }}</h2>
        <div>
          <p class="home-portal__desc">{{ t.purposeDesc }}</p>
          <a
            class="home-portal__link"
            href="https://github.com/CQUT-OpenProject"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t.reposLink }} <span class="arrow">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Principles Section -->
    <section class="home-portal__principles" :aria-label="t.principlesLabel">
      <article class="principle-card">
        <span class="principle-card__num">01</span>
        <h3>{{ t.principle1Title }}</h3>
        <p>{{ t.principle1Desc }}</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__num">02</span>
        <h3>{{ t.principle2Title }}</h3>
        <p>{{ t.principle2Desc }}</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__num">03</span>
        <h3>{{ t.principle3Title }}</h3>
        <p>{{ t.principle3Desc }}</p>
      </article>
    </section>

    <!-- Join Us Section -->
    <section class="home-portal__section" aria-labelledby="join-title">
      <p class="home-portal__eyebrow">{{ t.joinEyebrow }}</p>
      <div class="home-portal__grid">
        <h2 id="join-title" class="home-portal__heading" v-html="t.joinTitle"></h2>
        <div class="home-portal__join-content">
          <p class="home-portal__desc">{{ t.joinDesc }}</p>
          <div class="home-portal__actions">
            <a
              class="home-portal__btn home-portal__btn--primary"
              href="https://github.com/orgs/CQUT-OpenProject/discussions/2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t.joinBtn }} →
            </a>
            <a
              class="home-portal__btn home-portal__btn--alt"
              href="https://github.com/CQUT-OpenProject/.github/issues/new"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t.submitBtn }} →
            </a>
          </div>
          <small class="home-portal__note">{{ t.note }}</small>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";

const { lang } = useData();

const zh = {
  eyebrow: "我们的目的",
  purposeTitle: "释放每一个被埋没的 idea",
  purposeDesc:
    "我们相信，学生时代产出的优秀作品不该在课程结束后被遗忘在硬盘里。为校园软件、课程设计与实用工具提供长期托管与协作空间，让零散的作业和个人项目能持续服务校园。",
  reposLink: "查看公开仓库",
  principlesLabel: "组织原则",
  principle1Title: "拒绝一次性交付",
  principle1Desc:
    "为每个作业、课程设计建立独立仓库，支持多分支协作，让代码在真实的反馈中持续迭代，而不是打包堆积。",
  principle2Title: "人人都是维护者",
  principle2Desc:
    "不设繁琐门槛。在 Issue 发起评论并完成人工审核后即刻获取组织权限，让任何一次小的改进都能随时发生。",
  principle3Title: "坚守非商业化底线",
  principle3Desc:
    "所有仓库内容受 CC BY-NC 4.0 协议保护。坚决抵制任何形式的有偿传播与商业变现，确保知识纯粹的自由流通。",
  joinEyebrow: "参与其中",
  joinTitle: "上传你的创意，<br />或加入我们。",
  joinDesc:
    "我们鼓励上传平时作业、课程设计、需要长期迭代维护的项目，或者常开服务于学校的各类开源软件与实用工具。我们专注代码类资源的分支协作与长期维护。",
  joinBtn: "加入我们",
  submitBtn: "提交资源",
  note: "本社区零门槛、零费用。完成 Issue 评论申请后，请于关联邮箱中接受 GitHub 组织邀请。",
};

const en = {
  eyebrow: "Our Purpose",
  purposeTitle: "Bring every buried idea to light",
  purposeDesc:
    "We believe great work produced during student years shouldn't be forgotten on a hard drive once a course ends. We provide long-term hosting and a collaborative space for campus software, course projects, and practical tools, so scattered assignments and personal projects can keep serving the campus.",
  reposLink: "Browse public repositories",
  principlesLabel: "Community principles",
  principle1Title: "No throwaway deliveries",
  principle1Desc:
    "Every assignment and course project gets its own repository with multi-branch collaboration, so code keeps evolving through real feedback instead of being archived and forgotten.",
  principle2Title: "Everyone is a maintainer",
  principle2Desc:
    "No high barriers. Comment on an issue, pass a quick human review, and you immediately get organization access — so any small improvement can happen at any time.",
  principle3Title: "Strictly non-commercial",
  principle3Desc:
    "All repository content is protected by the CC BY-NC 4.0 license. We firmly reject any paid distribution or commercial monetization, keeping knowledge free to flow.",
  joinEyebrow: "Get Involved",
  joinTitle: "Share your ideas,<br />or join us.",
  joinDesc:
    "We welcome regular assignments, course projects, and anything that needs long-term iteration and maintenance — as well as open-source software and practical tools that keep serving the school. We focus on branch collaboration and long-term maintenance of code-based resources.",
  joinBtn: "Join us",
  submitBtn: "Submit a resource",
  note: "This community is free with no barriers. After requesting access by commenting on an issue, accept the GitHub organization invitation at the linked email address.",
};

const t = computed(() => (lang.value.startsWith("en") ? en : zh));
</script>

<style scoped>
.home-portal {
  margin-top: 2rem;
}

.home-portal__section {
  padding: 3rem 0;
  border-top: 1px solid var(--vp-c-divider);
}

.home-portal__eyebrow {
  margin: 0 0 1rem 0;
  color: var(--vp-c-brand-1);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.home-portal__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .home-portal__grid {
    grid-template-columns: 5fr 7fr;
    gap: 2rem;
  }
}

.home-portal__heading {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}

.home-portal__desc {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-2);
  line-height: 1.7;
  font-size: 1rem;
}

.home-portal__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.home-portal__link:hover {
  color: var(--vp-c-brand-2);
}

.home-portal__principles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  padding: 3rem 0;
  border-top: 1px solid var(--vp-c-divider);
}

@media (min-width: 768px) {
  .home-portal__principles {
    grid-template-columns: repeat(3, 1fr);
  }
}

.principle-card {
  padding: 1.5rem;
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-border);
}

.principle-card__num {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  color: var(--vp-c-brand-1);
  font-size: 0.9rem;
}

.principle-card h3 {
  margin: 0.75rem 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}

.principle-card p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  line-height: 1.6;
}

.home-portal__join-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.home-portal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.home-portal__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 1.4rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none !important;
}

.home-portal__btn--primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text) !important;
}
.home-portal__btn--primary:hover {
  background: var(--vp-button-brand-hover-bg);
}

.home-portal__btn--alt {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-border);
}
.home-portal__btn--alt:hover {
  border-color: var(--vp-c-brand-1);
}

.home-portal__note {
  color: var(--vp-c-text-2);
  font-size: 0.85rem;
  line-height: 1.5;
}
</style>
