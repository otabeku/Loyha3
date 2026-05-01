<template>
  <div>
    <div class="red" v-if="showMenu">
      <div class="ded">
        <ul>
          <li><router-link :to="{ name: 'home' }">О Нас</router-link></li>
          <li><router-link :to="{ name: 'res' }">Рассрочка</router-link></li>
          <li><router-link :to="{ name: 'ofer' }"> Оферта</router-link></li>
          <li>
            <router-link :to="{ name: 'home' }">Доставка и оплата</router-link>
          </li>
          <li>
            <router-link :to="{ name: 'home' }">Сервисные центры</router-link>
          </li>
          <li>
            <router-link :to="{ name: 'nash' }"> Наши магазины</router-link>
          </li>
        </ul>
      </div>
      <h1 v-on:click="toggleMenu">x</h1>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      showMenu: true,
    };
  },
  methods: {
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
  },
};
</script>
<style scoped>
.red {
  z-index: 1000;
}
h1 {
  position: relative;
  right: 20px;
  color: red;
}
.red {
  width: 100%;
  height: 100%;
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: end;
  position: absolute;
  top: 5px;
  animation: anim 2s ease;
  transition: all 1s ease;
}
ul{
  width: 100%;
  margin: 0 auto;
}
li {
  list-style: none;
  padding: 20px 5px;
  width: 100%;
}
a {
  text-decoration: none;
  color: black;

  padding: 20px 10px;
}
a:hover {
  background-color: rgba(0, 0, 0, 0.251);
  width: 100%;
}
.ded {
  width: 400px;
  height: 83.3vh;
  background-color: rgb(255, 255, 255);
}
@keyframes anim {
  0% {
    right: -100%;
  }
  100% {
    right: 0px;
  }
}
</style>
