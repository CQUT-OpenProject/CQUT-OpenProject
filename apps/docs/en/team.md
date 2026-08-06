---
layout: page
description: CQUT-OpenProject team members
---

<script setup>
import { VPTeamPage, VPTeamPageTitle, VPTeamMembers } from "vitepress/theme";

const members = [
  {
    avatar: "https://github.com/UE-DND.png",
    name: "UE-DND",
    title: "Founder",
    links: [{ icon: "github", link: "https://github.com/UE-DND" }],
  },
  {
    avatar: "https://github.com/uednd.png",
    name: "uednd",
    title: "Maintainer",
    links: [{ icon: "github", link: "https://github.com/uednd" }],
  },
  {
    avatar: "https://github.com/yin2hao.png",
    name: "yin2hao",
    title: "Maintainer",
    links: [{ icon: "github", link: "https://github.com/yin2hao" }],
  },
  {
    avatar: "https://github.com/H-Sofie.png",
    name: "H-Sofie",
    title: "Maintainer",
    links: [{ icon: "github", link: "https://github.com/H-Sofie" }],
  },
  {
    avatar: "https://github.com/DemoJustLuGuo.png",
    name: "DemoJustLuGuo",
    title: "Maintainer",
    links: [{ icon: "github", link: "https://github.com/DemoJustLuGuo" }],
  },
];
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>Team</template>
    <template #lead>
      CQUT-OpenProject is maintained by following members in the organization.
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers size="medium" :members="members" />
</VPTeamPage>
