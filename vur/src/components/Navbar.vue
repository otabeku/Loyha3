<template>
  <div>
    <div class="main1">
      <div class="container">
        <div class="div1">
          <router-link :to="{ name: 'home' }">О Нас</router-link>
          <router-link :to="{ name: 'res' }">Рассрочка</router-link>
          <router-link :to="{ name: 'ofer' }"> Оферта</router-link>
          <router-link :to="{ name: 'home' }">Доставка и оплата</router-link>
          <router-link :to="{ name: 'home' }">Сервисные центры</router-link>
          <router-link :to="{ name: 'nash' }"> Наши магазины</router-link>
        </div>
        <div class="div2">
          <p><img src="../assets/headset 1.svg" alt="" />71 207 77 88</p>

          <div class="dropdown">
            <a class="btn pulse">
              <button>РУС <img src="../assets/Vector (2).svg" alt="" /></button
            ></a>
            <div class="dropdown-content" >
              <li><a href="./al_course.html">Englesh</a></li>
              <li><a href="./course_details.html">Uzbek</a></li>
            </div>
          </div>
        </div>
      </div>
      <div class="container1">
       <div class="box">
        <i class='bxr  bx-menu-left'  v-on:click="toggleMenu"></i> 
         <img src="../assets/Vector (1).png" alt="">
        <img src="../assets/Vector (1).svg" alt="">
       </div>
       <Medianavbar v-if="showMenu" />
      </div>
    </div>
    <!-- navbar2 -->
     <div class="main2">
      <div class="container">
        <div class="div1">
          <img class="ser" src="../assets/Vector (1).png" alt="">
          <button v-on:click="toga">
            <i class='bxr  bx-grid-circle-diagonal-right'  ></i> Каталог
          </button>
          <form action="">
            <input placeholder="Я ишу..." type="text">
            <button><img src="../assets/Vector (1).svg" alt=""> Найти</button>
          </form>
        </div>
        <div class="div2">
          <router-link :to="{ name: 'cab' }"
            ><i class="bxr bx-user"></i> Кабинет</router-link
          >
          <router-link :to="{ name: 'srav' }"
            ><i class="bxr bx-swap-horizontal"></i> Сравнение</router-link
          >
          <router-link :to="{ name: 'izb' }"
            ><i class="bxr bx-heart"></i> Избранное</router-link
          >

          <router-link :to="{ name: 'karz' }"
            ><i class="bxr bx-cart-minus"></i> Корзина</router-link
          >
        </div>
      </div>
    </div> 
         <Catigoria v-if="shower"/>
    <!-- //////////////////////// -->
  </div>
</template>
<script>
import Catigoria from './Catigoria.vue';
import Medianavbar from './Medianavbar.vue';

export default {
components: {
  Medianavbar,
  Catigoria
},
  data() {
    return {
      showMenu: false,
      shower: false,
    };
  },
  methods: {
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
    toga() {
      this.shower = !this.shower;
    },
  },};
</script>
<style scoped>
/* ///////////////////////////// */

/* Dropdown Menu */

.dropdown {
  position: relative;
  display: inline-block;
}
.dropdown-content {
  position: absolute;
  top: 100%;
  left: -100px;
  background: white;
  min-width: 160px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  opacity: 0;
  transform: translateY(-10px);
  transition: all 0.3s;
  pointer-events: none;
  border-radius: 0.5rem;
}

.dropdown:hover .dropdown-content {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.dropdown-content a {
  color: #374151;
  padding: 0.5rem 1rem;
  text-decoration: none;
  display: block;
}

.dropdown-content a:hover {
  background: #f3f4f6;
}
/* drop */
/* //////////////////////////////////////////////// */
.main1 {
  width: 100%;
  background: #29795c;
  color: #fff;
  padding: 5px 0px;
}
.main1 .container {
  width: 1300px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.main1 .container .div1 {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
}

.main1 .container .div1 a {
  text-decoration: none;
  color: #fff;
  font-family: sans-serif;
}
.main1 .container .div2 {
  display: flex;
  align-items: center;
  gap: 30px;
}
.main1 .container .div2 button {
  padding: 5px 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ffffff1a;
  border: 1px solid #ffffff1a;
  font-size: 15px;
  color: #fff;
  font-weight: bold;
  border-radius: 25px;
}
.main1 .container .div2 p {
  display: flex;
  align-items: center;
  gap: 8px;
}

.main1 .container1{
  width: 96%;
  margin: 0 auto;
  padding: 10px 0px;
  display: none;

}
.main1 .container1 .box{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.main1 .container1 .box i{
  font-size: 30px;
}
/* mian2 */

.main2 {
  width: 100%;
  background: #33a87e;
  padding: 10px 0px;
}
.main2 .container {
  width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.main2 .container .div1 {
  display: flex;
  align-items: center;
  gap: 30px;
}
.main2 .container .div1 button{
  padding: 5px  10px;
  background: #29795C;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  border:1px solid #29795C;
  border-radius: 20px;
}
.main2 .container .div1 button i{
  font-size: 20px;
}

.main2 .container .div1 form input{
  width: 300px;
  padding: 9px 20px;
  border: 1px solid rgba(0, 0, 0, 0);
  border-radius: 15px;
}
.main2 .container .div1 form{
  position: relative;
}
.main2 .container .div1 form button{
  position: absolute;
  right: 3px;
  top: 3px;
}

.main2 .container .div2 {
  display: flex;
  align-items: center;
  gap: 30px;
}
.main2 .container .div2 a {
  text-decoration: none;
  color: #ffffff;
  font-family: sans-serif;
  display: flex;
  align-items: center;
  gap: 3px;
  flex-direction: column;
}
.main2 .container .div2 a i {
  font-size: 25px;
}

/* media */

@media screen and (max-width: 1400px) {
  .main1 {
    width: 100%;
  }
  .main1 .container {
    width: 96%;
    flex-wrap: wrap;
  }

  .main2 {
    width: 100%;
  }
  .main2 .container {
    width: 95%;
  }
}

@media screen and (max-width: 995px) {
  .main1 .container .div1 a {
    font-size: 10px;
  }
  .main1 .container .div2 p {
    font-size: 10px;
  }
.main2 .container .div1 .ser{
  width: 80px;
}
  .main2 .container .div1 form input{
  width: 200px;

}
.main2 .container .div2 a {

font-size: 10px;}
.main2 .container .div2 a i {
  font-size: 15px;
}
.main2 .container .div1 button{
  padding: 5px  10px;
  font-size: 12px;


}
.main2 .container .div1 button i{
  font-size: 15px;
}

}

@media screen and (max-width: 740px) {
  .main1 .container {
    display: none;
  }
  .main1 .container1{
    display: block;
  }
  .main2{
    display: none;
  }
}
</style>
