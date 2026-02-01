<script setup lang="ts">
import { onMounted, defineProps } from 'vue';
import { Chart } from 'chart.js'

const props = defineProps<{ data: { boxType: string; efficiency: number } }>();
onMounted(() => {
  const ctx = document.getElementById('responseGraph') as HTMLCanvadElement new Chart(ctx, {
    type: 'line',
    datasets: [{
      labels: 'Respuesta en frecuencia',
      data: [0.8, 0.9, 1.0, 0.85, 0.7],
      borderColor: 'blue',
      fill: false
    }]
  } )
})
</script>

<template>
  <div class="graph-panel">
    <h3>Visualización del diseño</h3>
    <p>Tipo de caja: {{ props.data.boxType }}</p>
    <p>Eficiencia: {{ props.data.efficiency * 100 }}%</p>
    <!-- Aquí se integraría Three.js para mostrar respuesta en frecuencia -->
    <canvas id="responseGraph" width="400" height="200"></canvas>
  </div>
</template>
