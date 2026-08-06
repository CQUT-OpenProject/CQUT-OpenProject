import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import ColorSwatch from "./components/ColorSwatch.vue";
import DoDont from "./components/DoDont.vue";
import DownloadCard from "./components/DownloadCard.vue";
import HomePortal from "./components/HomePortal.vue";
import LogoShowcase from "./components/LogoShowcase.vue";
import SpecCard from "./components/SpecCard.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("ColorSwatch", ColorSwatch);
    app.component("DoDont", DoDont);
    app.component("DownloadCard", DownloadCard);
    app.component("LogoShowcase", LogoShowcase);
    app.component("HomePortal", HomePortal);
    app.component("SpecCard", SpecCard);
  },
  setup() {
    if (typeof window !== "undefined") {
      const { lang } = useData();
      const fixAccessibility = () => {
        const label = lang.value.startsWith("en") ? "Toggle appearance" : "切换外观";
        document.querySelectorAll("button.VPSwitchAppearance").forEach((btn) => {
          if (!btn.getAttribute("aria-label") || btn.getAttribute("title") === "") {
            btn.setAttribute("aria-label", label);
            btn.setAttribute("title", label);
          }
        });
      };
      if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", fixAccessibility);
      } else {
        fixAccessibility();
      }
    }
  },
} satisfies Theme;
