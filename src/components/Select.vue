<template>
  <select
    @change="$emit('update:modelValue', $event.target.value)"
    class="custom-select"
  >
    <option
      v-for="(type, i) in types"
      :key="i"
      :value="type.name"
    >{{type.name}}</option>
  </select>
</template>

<script>
export default {
  props: {
    modelValue: String,
    types: Object
  }
}
</script>

<style>

</style>