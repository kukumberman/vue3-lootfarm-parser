<template>
  <Navbar :items="items"/>
  <!-- <div id="nav">
    <router-link to="/">Parser</router-link> |
    <router-link to="/about">About</router-link>
  </div> -->
  <router-view/>
</template>

<script>
import Navbar from "@/components/Navbar.vue";

export default {
  data() {
    return {
      items: [
        { to: "/artificers", title: "Artificers" },
        { to: "/about", title: "About" }
      ]
    }
  },
  components: {
    Navbar
  }
}
</script>

<style>

</style>
