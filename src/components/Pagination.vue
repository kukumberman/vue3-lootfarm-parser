<template>
  <ul class="pagination">
    <PageItem
      title="&laquo;"
      :class="{ disabled: modelValue == 0 }"
      @btn-click="$emit('update:modelValue', modelValue - 1)"
    />
    <PageItem
      v-for="(page, index) in pageCount"
      :key="index"
      :title="page.toString()"
      :class="{ active: modelValue == index }"
      @btn-click="$emit('update:modelValue', index)"
    />
    <PageItem
      title="&raquo;"
      :class="{ disabled: modelValue == pageCount - 1 }"
      @btn-click="$emit('update:modelValue', modelValue + 1)"
    />
  </ul>
</template>

<script>
import PageItem from "@/components/PageItem.vue";

export default {
  props: {
    modelValue: Number,
    pageCount: Number
  },
  components: {
    PageItem
  }
}
</script>

<style>

</style>