import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/scss/main.scss";
import "./composables/useMonkey"; // sets <html data-abe> before first paint

const app = createApp(App);

app.use(router);

app.mount("#app");
