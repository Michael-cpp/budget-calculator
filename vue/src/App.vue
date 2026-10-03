<template>
  <Header @toggle-add-purchase="toggleAddPurchase" :showAddPurchase="showAddPurchase" :totalBudget="totalBudget" />
  <AddPurchase ref="AddPurchase" v-show="showAddPurchase" @add-purchase="addPurchase" />
  <purchases @delete-purchase="deletePurchase" :purchases_list="purchases_list"/>
</template>

<script>
import Header from "./components/Header.vue";
import Purchases from "./components/Purchases.vue";
import AddPurchase from "./components/AddPurchase.vue";
import { PERSON_1, BOTH } from "./people.js";

export default {
  name: 'App',
  components: {
    Header,
    Purchases,
    AddPurchase,
  },
  data() {
    return {
      showAddPurchase: false,
      purchases: [],
      purchases_list: [],
      api_url: 'http://172.84.24.14:83/index.php?',
    }
  },
  methods: {
    toggleAddPurchase() {
      this.showAddPurchase = !this.showAddPurchase;
      if (this.showAddPurchase) {
        this.$nextTick(() => this.$refs.AddPurchase.focus());
      }
    },
    async addPurchase(purchase) {
      let res, data;
      try {
        res = await fetch( this.api_url+'entity=purchase', {
          method: 'POST',
          headers: {
            'Content-type': 'application/json',
          },
          body: JSON.stringify(purchase),
        })
        data = await res.json();
      } catch (e) {
        alert('Error saving purchase: ' + e.message);
        return;
      }
      if (!res.ok) {
        alert('Error saving purchase: ' + (data.errors ? data.errors.join(', ') : data.message));
        return;
      }
      this.purchases = [data, ...this.purchases];
      this.purchases_list = [data, ...this.purchases_list];
    },
    async deletePurchase(id) {
      if (confirm('Are you sure?')) {
        let res;
        try {
          res = await fetch(this.api_url+'entity=purchase&id='+id, {
            method: 'DELETE'
          });
        } catch (e) {
          alert('Error deleting purchase');
          return;
        }
        if (res.status === 200) {
          this.purchases = this.purchases.filter((purchase) => purchase.id !== id);
          this.purchases_list = this.purchases_list.filter((purchase) => purchase.id !== id);
          this.$nextTick(this.handleScroll);
        } else {
          alert('Error deleting purchase');
        }
      }
    },
    async fetchPurchases() {
      const res = await fetch(this.api_url+'entity=purchase');
      const data = await res.json();
      return data;
    },
    extra_round(num) {
      return Math.round((num + Number.EPSILON) * 100) / 100;
    },
    handleScroll() {
      let len = this.purchases_list.length;
      if (len < this.purchases.length && window.scrollY + window.innerHeight >= document.body.scrollHeight - 50) {
        let add_data = this.purchases.slice(len, len+10)
        this.purchases_list = [
            ...this.purchases_list, ...add_data
        ]
        // keep loading until the page is tall enough to scroll
        this.$nextTick(this.handleScroll);
      }
    }
  },
  computed: {
    totalBudget() {
      let budget = 0;
      for (let i = this.purchases.length - 1; i >= 0; i--) {
        let price = (this.purchases[i].owner == BOTH ? this.extra_round(this.purchases[i].price / 2) : this.purchases[i].price);
        if (this.purchases[i].buyer == this.purchases[i].owner) {
          continue;
        }
        if (this.purchases[i].buyer == PERSON_1) {
          budget -= price;
        } else {
          budget += price;
        }
      }
      return this.extra_round(budget / 100);
    }
  },
  async created() {
    this.purchases = await this.fetchPurchases();
    this.purchases_list = this.purchases.slice(0, 10);
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('resize', this.handleScroll);
    this.$nextTick(this.handleScroll);
  }
}

</script>

<style>

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: sans-serif;
}

.container {
  max-width: 500px;
  margin: 30px auto;
  overflow: auto;
  min-height: 300px;
  border: 1px solid steelblue;
  padding: 30px;
  border-radius: 5px;
}

.btn {
  display: inline-block;
  background: #000;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  font-size: 15px;
  font-family: inherit;
}

.btn:focus {
  outline: none;
}

.btn:active {
  transform: scale(0.98);
}

.btn-block {
  display: block;
  width: 100%;
}
</style>
