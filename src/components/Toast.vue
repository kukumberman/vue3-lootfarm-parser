<template>
  <div class="position-fixed bottom-0 right-0 p-3" style="z-index: 5; right: 0; bottom: 0;">
    <div id="liveToast" class="toast" :class="getClass()" role="alert" aria-live="assertive" aria-atomic="true" data-delay="2000">
      <div class="toast-header">
        <!-- <img src="..." class="rounded mr-2" alt="..."> -->
        <strong class="mr-auto">{{ modelValue.title }}</strong>
        <!-- <small>11 mins ago</small> -->
        <button type="button" class="ml-2 mb-1 close" data-dismiss="toast" aria-label="Close"
          @click="$emit('update:modelValue', { ...modelValue, visible: false })"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="toast-body">
        <span>{{ modelValue.message }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    modelValue: Object,
  },
  methods: {
    getClass() {
      return {
        "show": this.modelValue.visible,
        "hide": !this.modelValue.visible
      }
    }
  }
}
</script>

<style>

</style>