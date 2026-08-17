import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import "./Style.css";

// Creamos la aplicación Vue.
//
// Luego registramos Vue Router para poder
// navegar entre las diferentes vistas.
createApp(App)
    .use(router)
    .mount("#app");