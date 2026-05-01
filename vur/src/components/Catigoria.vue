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
  background-color: rgb(255, 255, 255);
  display: flex;
  justify-content: end;
  position: absolute;
  top: 105px;
  left: 0px;
  animation: anim 2s ease;
  transition: all 1s ease;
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
}
.ded {
  width: 100%;
  height: 83.3vh;
  background-color: rgb(255, 255, 255);
    animation: anim 2s ease;
  transition: all 1s ease;
}
@keyframes anim {
  0% {
    top: -100%;
  }
  100% {
    top: 105px;
  }
}

.home {
  display: flex;
}
</style>
