import { sanitizeSentryEvent } from "./sentry-privacy.js";
import DefaultTheme from "vitepress/theme";
import * as Sentry from "@sentry/vue";
import { h } from "vue";
import DocActions from "./DocActions.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, { "doc-before": () => h(DocActions) }),
  enhanceApp({ app }) {
    if (typeof window !== "undefined" && import.meta.env.PROD) {
      Sentry.init({
        app,
        // Formspark's destination in Calmdots, which takes errors from this
        // SDK. The site's Content-Security-Policy has to allow the host.
        dsn: "https://8dcdeb767cc2ee39c47fcb94ae735eee@app.calmdots.com/errors/1",
        sendDefaultPii: false,
        beforeSend: sanitizeSentryEvent,
        beforeBreadcrumb: () => null,
      });
    }
  },
};
