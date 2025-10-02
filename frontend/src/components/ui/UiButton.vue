<script setup lang="ts">

const {size: 'base'} = defineProps<{
  size: 'xs' | 'base' | 'xl', default: 'base'
}>()

</script>


<template>

  <Button>
    <slot/>
  </Button>

</template>
