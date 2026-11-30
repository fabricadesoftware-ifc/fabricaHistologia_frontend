import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { openReplayPinia } from './plugins/openreplayPinia';
import { useNavigationStore } from './stores/blog/navigation';
import './assets/styles/main.css';

import App from './App.vue';
import router from './router';

const app = createApp(App);
const pinia = createPinia();
// estado dos stores nas gravações do OpenReplay (sem token/senha)
pinia.use(openReplayPinia);

app.use(router);
app.use(pinia);

const navigationStore = useNavigationStore();

router.beforeEach((to, from) => {
  
  if (router.path != '/') {
  navigationStore.addToHistory(to.path);
  }

  if (to.path == '/') {
    navigationStore.state.history = []
  }
});

// Matomo: erro dentro de componente Vue não chega no window.onerror, então registra aqui
app.config.errorHandler = (err, _instance, info) => {
  console.error(err)
  const paq = window._paq
  const msg = err instanceof Error ? err.stack || err.message : String(err)
  paq?.push(['trackEvent', 'JavaScript Errors', location.href, `Vue (${info}): ${msg.slice(0, 500)}`])
}

app.mount('#app');