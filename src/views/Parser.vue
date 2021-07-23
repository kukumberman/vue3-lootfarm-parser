<template>
  <div class="container user-select-none">

    <h1>Parser</h1>
    
    <!-- <span>From:{{ compareFrom}}, To:{{compareTo}}</span> -->
    
    <div class="form-row">
      <div class="col">
        <Select v-model="compareFrom" :types="types"/>
      </div>
      <div class="col">
        <Select v-model="compareTo" :types="types"/>
      </div>
    </div>

    <div class="input-group">
      <div class="input-group-prepend">
        <div class="input-group-text">
          <input type="checkbox" v-model="useMinProfit">
        </div>
      </div>
      <input type="number" class="form-control" v-model="minProfit" step="0.1">
    </div>

    <template v-if="canCompareItems && pageCount > 0">
      <nav>
        <Pagination v-model="pageNumber" :pageCount="pageCount"/>
      </nav>
      <ItemList :displayItems="displayItems"/>
    </template>
    <p v-else class="text-center">No data with given parameters</p>

  </div>

</template>

<script>
import items from "@/config/fullpriceDOTA.json"
import Select from "@/components/Select.vue"
import Pagination from "@/components/Pagination.vue"
import ItemList from "@/components/ItemList.vue"

export default {
  components: {
    Select, Pagination, ItemList
  },
  data() {
    return {
      compareFrom: "Standard",
      compareTo: "Standard",
      useMinProfit: false,
      minProfit: 0.1,
      pageNumber: 0,
      items: [],
      remappedItems: [],
      comparedItems: [],
      displayItems: []
    }
  },
  created() {
    //this.fetchItems(); // ! in production
    this.remapItems(items);
  },
  methods: {
    fetchItems() {
      const itemsUrl = "https://loot.farm/fullpriceDOTA.json";
      const url = `https://node-deploy-alex.herokuapp.com/cors?url=${itemsUrl}`;
      
      fetch(url)
      .then(response => response.json())
      .then(data => {
        if (data.ok) this.remapItems(data.data);
        else alert("fetch response not ok!");
      })
      .catch(error => {
        console.log(error);
      });
    },
    remapItems(items) {
      this.items = items.map(item => {
        const candidate = this.types.find(t => item.name.startsWith(t.value));
        const type = candidate?.value ?? "Standard";
        const defaultName =  candidate ? item.name.replace(type + " ", "") : item.name;
        // const firstPart = item.name.split(" ")[0];
        // const includes = this.types.map(t => t.value).includes(firstPart);
        // const defaultName =  includes ? "" : "";
        return { 
          data: { ...item, price: item.price / 100 }, type, defaultName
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
        return this.remappedItems[key].length < 2;
      }).forEach(key => {
        delete this.remappedItems[key];
      });
      console.timeEnd("remove");
      console.log("filtered by length", Object.keys(this.remappedItems).length);
    },
    getItemsByType(type) {
      return this.items.filter(item => item.type === type);
    },
    recalculateItems() {
      this.comparedItems = this.getComparedItems;
    },
    updatePage() {
      const a = this.pageNumber * this.displayCount;
      const b = Math.min(a + this.displayCount, this.comparedItems.length);
      this.displayItems = this.comparedItems.slice(a, b);
    }
  },
  watch: {
    compareFrom() {
      this.recalculateItems();
      this.pageNumber = 0;
      this.updatePage();
    },
    compareTo() {
      this.recalculateItems();
      this.pageNumber = 0;
      this.updatePage();
    },
    useMinProfit() {
      this.recalculateItems();
      this.pageNumber = 0;
      this.updatePage();
    },
    minProfit() {
      this.recalculateItems();
      this.pageNumber = 0;
      this.updatePage();
    },
    pageNumber() {
      this.updatePage();
    }
  },
  computed: {
    displayCount() {
      return 5;
    },
    pageCount() {
      return Math.ceil(this.comparedItems.length / this.displayCount);
    },
    percentage() {
      return 0.97;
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
    types() {
      return [
        { name: "Standard", value: String(undefined) },
        { name: "Inscribed", value: "Inscribed" },
        { name: "Autographed", value: "Autographed" },
        { name: "Corrupted", value: "Corrupted" }
      ]
    },
    getComparedItems() {
      // console.time("foo");

      const array = Object.values(this.remappedItems)
      .reduce((acc, items) => {
        const from = items.find(item => item.type === this.compareFrom);
        const to = items.find(item => item.type === this.compareTo);
        if (from && to) {
          const profit = to.data.price * this.percentage - from.data.price;
          acc.push({ from, to, profit });
        }
        return acc;
      }, [])
      .filter(pair => this.useMinProfit ? pair.profit >= this.minProfit : true)
      .sort((a, b) => b.profit - a.profit);

      // console.timeEnd("foo");
      return array;
    },
  }
}
</script>

<style>

</style>