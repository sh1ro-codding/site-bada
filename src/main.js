import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n/index.js'

//.use(i18n)
//createApp(App).mount('#app')
createApp(App).use(router).use(i18n).mount('#app')