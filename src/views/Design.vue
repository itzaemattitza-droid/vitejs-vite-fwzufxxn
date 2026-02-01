<template>
  <div>
    <ObjectiveStep />
    <DriverStep />
    <ConstraintsStep />
    <ResultSummary />
    <GraphPanel />
    <ThreeScene />
  </div>
</template>

<script setup lang="ts">
import ObjectiveStep from '@/components/design/ObjectiveStep.vue';
import DriverStep from '@/components/design/DriverStep.vue';
import ConstraintsStep from '@/components/design/ConstraintsStep.vue';
import ResultSummary from '@/components/design/ResultSummary.vue';
import GraphPanel from '@/components/design/GraphPanel.vue';
import ThreeScene from '@/components/design/ThreeScene.vue';
</script>
