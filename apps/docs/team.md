---
layout: page
description: CQUT-OpenProject 团队成员
---

<script setup>
import { VPTeamPage, VPTeamPageTitle, VPTeamMembers } from "vitepress/theme";

const members = [
  {
    avatar: "https://github.com/UE-DND.png",
    name: "UE-DND",
    title: "创始人",
    links: [{ icon: "github", link: "https://github.com/UE-DND" }],
  },
  {
    avatar: "https://github.com/uednd.png",
    name: "uednd",
    title: "维护者",
    links: [{ icon: "github", link: "https://github.com/uednd" }],
  },
  {
    avatar: "https://github.com/yin2hao.png",
    name: "yin2hao",
    title: "维护者",
    links: [{ icon: "github", link: "https://github.com/yin2hao" }],
  },
  {
    avatar: "https://github.com/H-Sofie.png",
    name: "H-Sofie",
    title: "维护者",
    links: [{ icon: "github", link: "https://github.com/H-Sofie" }],
  },
  {
    avatar: "https://github.com/DemoJustLuGuo.png",
    name: "DemoJustLuGuo",
    title: "维护者",
    links: [{ icon: "github", link: "https://github.com/DemoJustLuGuo" }],
  },
];
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>团队</template>
    <template #lead>
      CQUT-OpenProject 由以下成员公开参与组织维护。
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers size="medium" :members="members" />
</VPTeamPage>
