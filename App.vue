<script setup>
  import { ref, watch, onMounted } from 'vue'
import SearchInput from './components/SearchInput.vue'
import WeatherCard from './components/WeatherCard.vue'

const places = ref(JSON.parse(localStorage.getItem('places') || '[]'))
watch(places, (list) => {
  localStorage.setItem('places', JSON.stringify(list))
}, { deep: true })
const selected = ref(0)

const addPlace = (data) => {
  places.value.push(data)
  selected.value = places.value.length - 1
}

const deletePlace = (name) => {
  if (confirm('Are you sure')) {
      places.value = places.value.filter(p => p.location.name !== name)
      selected.value = 0
  }
}

onMounted(() => {
  places.value.forEach(async (place, i) => {
    const { lat, lon, name } = place.location
    const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=294caf29c1a34662b2d30741250912&q=${lat},${lon}&days=3`)
    if (!res.ok) return
    const data = await res.json()
    data.location.name = name
    places.value[i] = data
  })
})
</script>
<template>
  <main>
    <!-- Date-->
    <div class="text-center mb-6">
      {{ new Date().toLocaleDateString('en-us', {
        weekday:'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
        }) 
      }}
    </div>
    <!-- Search-->
     <div>
        <SearchInput @place-data="addPlace"/>
        <nav class="flex justify-center gap-6 my-4 underline">
          <RouterLink to="/">Current</RouterLink>
          <RouterLink to="/hourly">Hourly</RouterLink>
          <RouterLink to="/forecast">3 Day Forecast</RouterLink>
        </nav>
     </div>

     <!-- weather cards-->
     <div v-show="$route.path === '/'" class="grid grid-cols-2 gap-4">
      <div v-for="(place, idx) in places" :key="idx" @click="selected = idx" :class="{ 'ring-4 ring-indigo-600 rounded-lg' : selected === idx }">
        <WeatherCard :place="place" @delete-place="deletePlace"/>
      </div>
     </div>
     <RouterView v-if="places[selected]" :place="places[selected]" />
  </main> 
</template>