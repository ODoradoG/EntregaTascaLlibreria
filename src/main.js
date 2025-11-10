import './assets/main.css'
import './llibreriaVUE/dist/exercicifinalsd3.css'
import llibreriaVUE from './llibreriaVUE/dist/llibreriaVUE.es.js'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.use(llibreriaVUE)
try {
  console.log('MyAlert registered?', !!app.component('MyAlert'))
  console.log('MyBadge registered?', !!app.component('MyBadge'))
  console.log('MyNavbar registered?', !!app.component('MyNavbar'))
} catch (e) {
  console.error('Runtime check failed', e)
}

app.mount('#app')
