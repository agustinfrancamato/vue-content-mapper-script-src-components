<script setup lang="ts">
import Child from './Child.vue'

const open = false
</script>

<template>
  <Child :label="open" />
</template>
