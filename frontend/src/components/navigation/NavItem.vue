<script setup lang="ts">
import type { INavItem } from '@/types/navigation.types.ts';


const props = defineProps<INavItem>();


</script>


<template>

  <router-link :to="{name: pathName}">
    <div class="nav-item">
      <img class="nav-item-icon">
      <p class="nav-item-title">{{title}}</p>
    </div>
  </router-link>

</template>


<style scoped lang="scss">


</style>
