<template>
  <table class="table table-bordered table-sm text-center">
    <thead class="thead-dark">
      <tr>
        <th scope="col">Uses</th>
        <th v-for="(count, index) in items" :key="index">
          <span>{{ index + 1 }}</span>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Amount</th>
        <td v-for="(count, index) in items" :key="index" :class="getClass(count)">
          <span>{{ count }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: {
    items: Array,
  },
  methods: {
    getClass(amount) {
      return {
        "table-success": amount > 0,
        "table-danger": amount == 0
      }
    }
  }
}
</script>

<style>

</style>