<script setup>
import { computed } from 'vue'
import { Chart } from 'vue-chartjs'
import { Chart as ChartJS, registerables } from 'chart.js'
ChartJS.register(...registerables)

const props = defineProps({ place: Object })

const chartData = computed(() => {
  const hours = props.place.forecast.forecastday[0].hour // today
  return {
    labels: hours.map((h) => h.time.split(' ')[1]),
    datasets: [
      { type: 'bar', label: 'Temperature (°C)', data: hours.map((h) => h.temp_c), backgroundColor: 'orange', yAxisID: 'y' },
      { type: 'bar', label: 'Rain (mm)', data: hours.map((h) => h.precip_mm), backgroundColor: 'blue', yAxisID: 'rain' },
    ],
  }
})

const options = {
  scales: {
    y: { position: 'left' },
    rain: { position: 'right', beginAtZero: true, suggestedMax: 5 },
  },
}
</script>

<template>
  <h2 class="text-2xl text-center my-4">Hourly: {{ place.location.name }}</h2>
  <Chart type="bar" :data="chartData" :options="options" aria-label="Today's hourly temperature and rain" />
</template>