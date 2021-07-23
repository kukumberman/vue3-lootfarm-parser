<template>
  <li
    class="list-group-item d-flex align-items-center justify-content-between"
  >
    <button type="button" class="btn btn-light">📋</button>
    <span>{{ from.defaultName }}</span>
    <div>
      <span class="badge badge-pill" :class="getClass(from.type)">{{ from.data.price }}</span>
      <span class="badge badge-pill" :class="getClass(to.type)">{{ to.data.price }}</span>
    </div>
    <span>{{ truncate(profit) }} 💲</span>
    <span>{{ from.data.have }}/{{ from.data.max }}</span>
    <span>{{ to.data.have }}/{{ to.data.max }}</span>
  </li>
</template>

<script>
// &nbsp;
export default {
  props: {
    from: Object,
    to: Object,
    profit: Number,
  },
  methods: {
    getClass(type) {
      return {
        "badge-danger": type === "Corrupted",
        "badge-success": type === "Autographed",
        "badge-warning": type === "Inscribed",
        "badge-secondary": type === "Standard"
      }
    },
  },
  computed: {
    truncate() {
      return (value) => {
        return Math.trunc(value * 100) / 100;
      }
    },
  },
}
</script>

<style>

</style>