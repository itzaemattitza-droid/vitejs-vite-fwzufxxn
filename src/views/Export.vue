<template>
  <ExportOptions />
  <button @click="exportReport">Generar PDF</button>
</template>

<script setup lang="ts">
import ExportOptions from '@/components/export/ExportOptions.vue';
import { generatePDF } from '@/services/export.pdf';

function exportReport() {
  generatePDF({
    boxType: 'bass-reflex',
    efficiency: 0.85,
    riskLevel: 'low',
    justification: 'Volumen y frecuencia adecuados',
  });
}
</script>
