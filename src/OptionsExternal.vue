<script lang="ts" src="./OptionsExternal.ts"></script>

<template>
  <div @click="toggle">
    <Child :label="open" />
    {{ missing }}
  </div>
</template>
