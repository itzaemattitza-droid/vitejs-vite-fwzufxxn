<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <Sidebar />
    <router-view />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
</script>
