<script setup>
defineProps({ place: Object })
</script>

<template>
  <h2 class="text-2xl text-center my-4">3 Day Forecast: {{ place.location.name }}</h2>
  <table class="w-full text-center">
    <thead>
      <tr><th>Date</th><th>Conditions</th><th>High</th><th>Low</th></tr>
    </thead>
    <tbody>
      <tr v-for="day in place.forecast.forecastday" :key="day.date" class="border-t">
        <td class="p-2">{{ day.date }}</td>
        <td>{{ day.day.condition.text }}</td>
        <td>{{ Math.round(day.day.maxtemp_c) }}&deg;C</td>
        <td>{{ Math.round(day.day.mintemp_c) }}&deg;C</td>
      </tr>
    </tbody>
  </table>
</template>