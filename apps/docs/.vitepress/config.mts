import { defineConfig } from "vitepress";

const rawBase = process.env.DOCS_BASE_PATH || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export default defineConfig({
  lang: "zh-CN",
  title: "CQUT-OpenProject",
  description: "为校园开源项目提供长期托管与协作的开放社区，并沉淀开放的设计规范",
  base,
  outDir: "./dist",
  lastUpdated: true,
  head: [["link", { rel: "icon", href: `${base}favicon.svg`, type: "image/svg+xml" }]],
  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN",
    },
    en: {
      label: "English",
      lang: "en-US",
      link: "/en/",
      title: "CQUT-OpenProject",
      description:
        "An open community hosting and collaborating on campus open-source projects, with an open design system",
      themeConfig: {
        editLink: {
          pattern: "https://github.com/CQUT-OpenProject/home/edit/master/apps/docs/:path",
          text: "Edit this page on GitHub",
        },
        lastUpdated: {
          text: "Last updated",
          formatOptions: {
            dateStyle: "short",
            timeStyle: "short",
          },
        },
        nav: [
          { text: "Overview", link: "/en/" },
          { text: "Team", link: "/en/team/" },
          { text: "Design System", link: "/en/design/" },
        ],
        sidebar: [
          {
            text: "Design System",
            items: [
              { text: "Overview", link: "/en/design/" },
              {
                text: "Getting Started",
                collapsed: false,
                items: [
                  { text: "Design Principles", link: "/en/start/principles" },
                  { text: "Brand Identity & Naming", link: "/en/start/identity" },
                ],
              },
              {
                text: "Brand",
                collapsed: false,
                items: [
                  { text: "Logo", link: "/en/brand/logo" },
                  { text: "Color", link: "/en/brand/color" },
                  { text: "Typography & Imagery", link: "/en/brand/typography-imagery" },
                  { text: "Misuse", link: "/en/brand/misuse" },
                  { text: "University VI Reference", link: "/en/brand/cqut-vi" },
                ],
              },
              {
                text: "Foundations",
                collapsed: false,
                items: [
                  { text: "Interface Foundations", link: "/en/foundations/system" },
                  { text: "Accessibility", link: "/en/foundations/accessibility" },
                ],
              },
              {
                text: "Patterns",
                collapsed: false,
                items: [
                  { text: "Navigation, Forms & Data", link: "/en/patterns/interface" },
                  { text: "States & Feedback", link: "/en/patterns/states" },
                ],
              },
              {
                text: "Content",
                collapsed: false,
                items: [
                  { text: "Language & Project Naming", link: "/en/content/writing" },
                  { text: "Attribution & Disclaimer", link: "/en/content/disclaimer" },
                  { text: "Brand Usage Policy", link: "/en/content/brand-usage" },
                ],
              },
              {
                text: "Resources",
                collapsed: false,
                items: [
                  { text: "Downloads", link: "/en/resources/downloads" },
                  { text: "Contributing & Changelog", link: "/en/resources/contributing" },
                ],
              },
            ],
          },
        ],
        footer: {
          message: "Content shared under the CC BY 4.0 license",
          copyright: "Copyright © 2026 CQUT-OpenProject",
        },
        docFooter: {
          prev: "Previous",
          next: "Next",
        },
        outline: {
          label: "On this page",
        },
        darkModeSwitchLabel: "Appearance",
        darkModeSwitchTitle: "Toggle appearance",
        lightModeSwitchTitle: "Toggle appearance",
        sidebarMenuLabel: "Menu",
        returnToTopLabel: "Back to top",
      },
    },
  },
  themeConfig: {
    logo: "/favicon.svg",
    siteTitle: "CQUT-OpenProject",
    editLink: {
      pattern: "https://github.com/CQUT-OpenProject/home/edit/master/apps/docs/:path",
      text: "在 GitHub 上编辑此页面",
    },
    lastUpdated: {
      text: "最后更新于",
      formatOptions: {
        dateStyle: "short",
        timeStyle: "short",
      },
    },
    nav: [
      { text: "概览", link: "/" },
      { text: "团队", link: "/team/" },
      { text: "设计规范", link: "/design/" },
    ],
    sidebar: [
      {
        text: "设计规范",
        items: [
          { text: "概览", link: "/design/" },
          {
            text: "开始使用",
            collapsed: false,
            items: [
              { text: "设计原则", link: "/start/principles" },
              { text: "品牌身份与命名", link: "/start/identity" },
            ],
          },
          {
            text: "品牌",
            collapsed: false,
            items: [
              { text: "标志", link: "/brand/logo" },
              { text: "颜色", link: "/brand/color" },
              { text: "排版与图像", link: "/brand/typography-imagery" },
              { text: "禁止用法", link: "/brand/misuse" },
              { text: "校训与 VI", link: "/brand/cqut-vi" },
            ],
          },
          {
            text: "基础",
            collapsed: false,
            items: [
              { text: "界面基础系统", link: "/foundations/system" },
              { text: "可访问性", link: "/foundations/accessibility" },
            ],
          },
          {
            text: "模式",
            collapsed: false,
            items: [
              { text: "导航、表单与数据", link: "/patterns/interface" },
              { text: "状态与反馈", link: "/patterns/states" },
            ],
          },
          {
            text: "内容",
            collapsed: false,
            items: [
              { text: "语言与项目命名", link: "/content/writing" },
              { text: "来源与非官方声明", link: "/content/disclaimer" },
              { text: "品牌使用政策", link: "/content/brand-usage" },
            ],
          },
          {
            text: "资源",
            collapsed: false,
            items: [
              { text: "下载", link: "/resources/downloads" },
              { text: "贡献与变更", link: "/resources/contributing" },
            ],
          },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/CQUT-OpenProject/home" }],
    footer: {
      message: "基于 CC BY-NC 4.0 许可协议共享",
      copyright: "Copyright © 2026 CQUT-OpenProject",
    },
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    outline: {
      label: "页面导航",
    },
    darkModeSwitchLabel: "外观",
    darkModeSwitchTitle: "切换外观",
    lightModeSwitchTitle: "切换外观",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
  },
});
