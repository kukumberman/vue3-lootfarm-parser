<template>
  <ul class="list-group">
    <ComparedItem
      v-for="({from, to, profit}, i) in displayItems"
      :key="i"
      :from="from"
      :to="to"
      :profit="profit"
    />
  </ul>
</template>

<script>
import ComparedItem from "@/components/ComparedItem.vue"

export default {
  props: {
    displayItems: Array,
  },
  components: {
    ComparedItem
  }
}
</script>

<style>

</style>