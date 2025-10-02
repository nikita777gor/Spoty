<script setup lang="ts">
import type { INavItem } from '@/types/navigation.types.ts';
import NavItem from '@/components/navigation/NavItem.vue';

const navItems: INavItem[] = [
  {
    pathName: 'Main',
    title: 'Главная',
    icon: '/icon.png'
  }
] as const;

</script>

<template>

  <div class="nav">
    <NavItem v-for="nav of navItems"
      :key="nav.pathName" :pathName="nav.pathName" :icon="nav.icon" :title="nav.title"
    />
  </div>

</template>


<style lang="scss">
@use "@/assets/scss/modules/navigation" as *;

</style>
