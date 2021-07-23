<template>
  <h1>Parser</h1>
  
  <span>From:{{ compareFrom}}, To:{{compareTo}}</span>
  
  <div>
    <Select v-model="compareFrom" :types="types"/>
    <Select v-model="compareTo" :types="types"/>
  </div>
  
  <!-- <div>
    <span>{{getFilteredItems.length}}</span>
    <Select v-model="filteredType" :types="types"/> 
  </div> -->

  <ul v-if="canCompareItems">
    <li v-for="({from, to, profit}, i) in getComparedItems" :key="i">
      <p>
        <span>{{from.defaultName}}</span>&nbsp;
        <span :class="getClass(from.type)">{{from.type}}</span>&nbsp;
        <span :class="getClass(to.type)">{{to.type}}</span>&nbsp;
        <span>{{profit}}</span>
      </p>

      <!-- <span>{{from.defaultName}}: {{from.type}} - {{to.type}} - {{profit}}</span> -->
    </li>
  </ul>
  <p v-else>Choose values</p>

</template>

<script>
import items from "@/fullpriceDOTA.json"
import Select from "@/components/Select.vue"

export default {
  components: {
    Select
  },
  data() {
    return {
      compareFrom: String(undefined),
      compareTo: String(undefined),
      filteredType: "",
      items: [],
      remappedItems: []
    }
  },
  created() {
    this.items = items.map(item => {
      const candidate = this.types.find(t => item.name.startsWith(t.value));
      const type = candidate?.value ?? String(undefined);
      const defaultName =  candidate ? item.name.replace(type + " ", "") : item.name;
      // const firstPart = item.name.split(" ")[0];
      // const includes = this.types.map(t => t.value).includes(firstPart);
      // const defaultName =  includes ? "" : "";
      return { 
        data: {
          ...item, price: item.price / 100
        }, 
        type,
        defaultName
      }
    });

    console.log("before remap", this.items.length);
    console.time("remap");
    this.remappedItems = this.items.reduce((acc, item) => {
      if (!acc[item.defaultName]) {
        acc[item.defaultName] = []
      }
      acc[item.defaultName].push(item);
      return acc;
    }, {});
    console.timeEnd("remap");
    console.log("after remap", Object.keys(this.remappedItems).length);

    // ! можно откинуть все ключи у которых кол-во елементов в массиве меньше 4
    console.time("remove");
    Object.keys(this.remappedItems).filter(key => {
      return this.remappedItems[key].length < 4;
    }).forEach(key => {
      delete this.remappedItems[key];
    });
    console.timeEnd("remove");
    console.log("filtered by length", Object.keys(this.remappedItems).length);
  },
  methods: {
    getItemsByType(type) {
      return this.items.filter(item => item.type === type);
    },
    getClass(type) {
      return {
        "text-danger bg-dark p-1": type === "Corrupted",
        "text-success bg-dark p-1": type === "Autographed",
        "text-warning bg-dark p-1": type === "Inscribed"
      }
    }
  },
  computed: {
    getPercentage() {
      return 0.97
    },
    canCompareItems() {
      if (!this.compareFrom || !this.compareTo) {
        return false;
      }
      if (this.compareTo == this.compareFrom) {
        return false;
      }
      return true;
    },
    getComparedItems() {
      console.time("foo");

      const array = Object.values(this.remappedItems).reduce((acc, items) => {
        const a = items.find(item => item.type === this.compareFrom);
        const b = items.find(item => item.type === this.compareTo);
        if (a && b) {
          const profit = b.data.price * this.getPercentage - a.data.price;
          acc.push({
            from: a,
            to: b,
            profit: profit
          });
        }
        return acc;
      }, []).sort((a, b) => b.profit - a.profit);

      console.timeEnd("foo");
      
      return array;
    },
    getFilteredItems() {
      return this.getItemsByType(this.filteredType)
    },
    types() {
      return [
        { name: "Standard", value: String(undefined) },
        { name: "Inscribed", value: "Inscribed" },
        { name: "Autographed", value: "Autographed" },
        { name: "Corrupted", value: "Corrupted" }
      ]
    },
  }
}
</script>

<style>

</style>