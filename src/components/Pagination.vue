<template>
  <ul class="pagination">
    <li
      v-for="(page, index) in pageCount" 
      :key="index"
      class="page-item"
      :class="{ active: modelValue == index }"
    >
      <button
        @click="$emit('update:modelValue', index)"
        class="page-link"
      >{{ page }}</button>
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    modelValue: Number,
    pageCount: Number
  }
}
</script>

<style>

</style>