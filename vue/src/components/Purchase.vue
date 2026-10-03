<template>
  <div class="purchase">
    <div class="title">
      {{date_create}}
      <p @click="$emit('delete-purchase', purchase.id)" class="del-btn">x</p>
    </div>
    <h3>{{purchase.description}}</h3>
    <p class="price">
      <span class="price">{{price}} &#8382; {{buyer}}</span>
      <span>{{owner}}</span>
    </p>
  </div>
</template>

<script>
import { PEOPLE, BOTH } from '../people.js'

export default {
  name: "purchase",
  props: {
    purchase: Object,
  },
  computed: {
    price() {
      return this.purchase.price / 100;
    },
    date_create() {
      let [date, time] = this.purchase.date_create.split(' ');
      let [year, month, day] = date.split('-');
      return day + '.' + month + '.' + year + ' ' + time;
    },
    buyer() {
      return PEOPLE[this.purchase.buyer];
    },
    owner() {
      if (this.purchase.owner === BOTH) {
        return '';
      }
      return PEOPLE[this.purchase.owner];
    }
  }
}
</script>

<style scoped>
  .del-btn {
    color: red;
    cursor: pointer;
    font-size: 15px;
    font-weight: bold;
  }

  .purchase {
    background: #f4f4f4;
    padding: 10px 20px;
  }

  .purchase .title, .purchase .price {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .purchase .price {
    font-weight: bold;
  }
</style>