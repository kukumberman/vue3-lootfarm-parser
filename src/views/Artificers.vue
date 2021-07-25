<template>
  <div class="container user-select-none">
    <h1 class="display-4 my-4 text-center">Artificers</h1>
    <div class="card">
      <div class="card-header">
        
        <div class="input-group my-2">
          <div class="input-group-prepend">
            <div class="input-group-text">
              <span>🍎</span>
            </div>
          </div>
          <input type="text" class="form-control" placeholder="steamID64" v-model="steamId">
          <div class="input-group-append">
            <button class="btn btn-primary" @click="fetchInventory">Fetch</button>
          </div>
        </div>

        <div class="input-group my-2">
          <div class="input-group-prepend">
            <div class="input-group-text">
              <span>🍏</span>
            </div>
          </div>
          <select class="custom-select" v-model="steamId">
            <option disabled>Select existing one</option>
            <option v-for="(id, index) in existingSteamIds" :key="index">{{ id }}</option>
          </select>
        </div>
        
      </div>

      <h1 v-if="fetchedId" class="my-2 text-center font-weight-light">{{ fetchedId }}</h1>

      <div class="card-body">
        <Table :items="chisels"/>
        <Table :items="hammers"/>
      </div>

      <Toast v-model="toast"/>

    </div>
  </div>
</template>

<script>
import config from "@/config/artificers.json";
import proxyFetch from "@/services/fetch.js";
import Table from "@/components/Table.vue";
import Toast from "@/components/Toast.vue";

export default {
  components: {
    Table, Toast
  },
  data() {
    return {
      toast: {
        visible: true,
        title: "♿️ Placeholder",
        message: "Lorem ipsum dolor sit amet.",
      },
      steamId: "",
      fetchedId: "",
      chisels: [],
      hammers: []
    }
  },
  computed: {
    existingSteamIds() {
      return [
        "76561198150543425",
        "76561198424454616"
      ]
    }
  },
  mounted() {
    this.restoreItems();
    // this.fetchTemporary();
  },
  methods: {
    restoreItems() {
      this.chisels = new Array(5).fill(0);
      this.hammers = new Array(15).fill(0);
    },
    fetchTemporary() {
      import("@/config/steamInventory.json").then(({ default: steamInventory }) => {
        this.parseInventory(steamInventory["assets"]);
      });
    },
    fetchInventory() {
      const url = `https://steamcommunity.com/inventory/${this.steamId}/570/2?l=english&count=5000`;
      proxyFetch(url)
      .then(response => response.json())
      .then(data => {
        if (data.ok) {
          this.fetchedId = this.steamId;
          this.restoreItems();
          this.parseInventory(data.data["assets"]);
          this.showToast("✅ Done", "Successfully fetched");
        }
        else {
          this.showToast("❌ Error", data.message);
        };
      })
      .catch(error => console.log(error))
    },
    parseInventory(items) {
      items.forEach((item) => {
        const itemId = item.classid;

        for (let i = 0; i < this.chisels.length; i++) {
          if (itemId === config.chisels[i]) {
            this.chisels[i]++;
            break;
          }
        }

        for (let i = 0; i < this.hammers.length; i++) {
          if (itemId === config.hammers[i]) {
            this.hammers[i]++;
            break;
          }
        }
      });
    },
    showToast(title, message) {
      this.toast = { visible: true, title, message }
    }
  },
}
</script>

<style>

</style>