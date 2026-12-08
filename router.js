import { createRouter, createWebHashHistory } from 'vue-router'
import HourlyView from './views/HourlyView.vue'
import ForecastView from './views/ForecastView.vue'

export default createRouter({
  history: createWebHashHistory(), 
  routes: [
    { path: '/', component: { render: () => null } }, 
    { path: '/hourly', component: HourlyView },
    { path: '/forecast', component: ForecastView },
  ],
})