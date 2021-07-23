<template>
  <li class="page-item">
    <button class="page-link" @click="$emit('btn-click')"
    >{{ title }}</button>
  </li>
</template>

<script>
export default {
  props: {
    title: String
  }
}
</script>

<style>

</style>