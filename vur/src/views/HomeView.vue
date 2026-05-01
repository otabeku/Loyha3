<template>
  <!-- ====>>>Main-1<<<=== -->
  <div class="banner-container">
    <div class="banner-top">
      <div class="banner-left">
        <h1 class="logo"><span class="green">DISK</span>KONT</h1>
        <p class="subtitle">Ваш интернет-магазин</p>
        <p class="desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
          Molestie pellentesque sodales et erat. Aliquet amet nunc <br />
          diam pellentesque volutpat mi gravida purus.
        </p>
      </div>
      <div class="banner-right">
        <img class="sesr" src="../assets/27 1.png" alt="phone image" />
        <img src="../assets/Ellipse 6.png" alt="ellipse background" />
      </div>
    </div>

    <div class="features">
      <div class="feature">
        <img src="../assets/Group (1).svg" alt="Рассрочка" />
        <div>
          <strong>Покупка в рассрочку</strong>
          <p>Удобные онлайн-рассрочки на товары</p>
        </div>
      </div>
      <div class="feature">
        <img src="../assets/fast-delivery.svg" alt="Доставка" />
        <div>
          <strong>Бесплатная доставка</strong>
          <p>Условия доставки товаров в Diskont</p>
        </div>
      </div>
      <div class="feature">
        <img src="../assets/guaranteed.svg" alt="Гарантия" />
        <div>
          <strong>Гарантия на товары</strong>
          <p>Узнайте о гарантии и возврате</p>
        </div>
      </div>
      <div class="feature">
        <img src="../assets/help.svg" alt="Помощь" />
        <div>
          <strong>Помощь</strong>
          <p>Частые вопросы</p>
        </div>
      </div>
    </div>
  </div>

  <!-- ====>>>Main-2<<<=== -->
  <Carusel />

  <!-- ====>>>Main-3<<<=== -->
  <div class="main4">
    <Card />
  </div>

  <div class="main5">
    <Card2 />
  </div>

  <!-- ====>>>Main-4<<<=== -->
  <div class="main9">
    <div class="container">
      <div class="head">
        <h1>Обзор продуктов</h1>
        <p>Смотреть все</p>
      </div>
      <div class="box">
        <img src="../assets/w1.png" alt="product 1" />
        <img src="../assets/w2.png" alt="product 2" />
        <img src="../assets/w3.png" alt="product 3" />
        <img src="../assets/w4.png" alt="product 4" />
        <img src="../assets/w5.png" alt="product 5" />
        <img src="../assets/w6.png" alt="product 6" />
        <img src="../assets/w7.png" alt="product 7" />
        <img src="../assets/w8.png" alt="product 8" />
        <img src="../assets/w9.png" alt="product 9" />
        <img src="../assets/w10.png" alt="product 10" />
        <img src="../assets/w11.png" alt="product 11" />
        <img src="../assets/w12.png" alt="product 12" />
      </div>
    </div>
  </div>
    <div class="main4">
    <Card2 />
  </div>
  <div class="main5">
    <Card />
  </div>



  <!-- ====>>>Main-5<<<=== -->
  <div class="main9">
    <div class="container">
      <div class="head">
        <h1>Видео-обзор</h1>
        <p>Смотреть все</p>
      </div>
      <div class="box">
        <video src="../assets/318862374_1009325996847604_4085238046976261349_n_mp4_nc_ht=inst.mp4" controls poster="../assets/poster1.jpg"></video>
        <video src="../assets/318862374_1009325996847604_4085238046976261349_n_mp4_nc_ht=inst.mp4" controls poster="../assets/poster2.jpg"></video>
        <video src="../assets/318862374_1009325996847604_4085238046976261349_n_mp4_nc_ht=inst.mp4" controls poster="../assets/poster3.jpg"></video>
        <video src="../assets/318862374_1009325996847604_4085238046976261349_n_mp4_nc_ht=inst.mp4" controls poster="../assets/poster4.jpg"></video>
      </div>
    </div>
  </div>
</template>

<script>
import Card from '@/components/CArd.vue'
import Card2 from '@/components/Card2.vue'
import Carusel from '@/components/Carusel.vue'

export default {
  components: {
    Carusel,
    Card,
    Card2
  }
}
</script>

<style scoped>
.banner-container {
  font-family: "Inter", sans-serif;
  padding: 20px;
  background-color: #f2f6fa;
}

.banner-top {
  width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  align-items: end;
  flex-wrap: wrap;
  background-color: white;
  padding: 0px 30px;
  border-radius: 6px;
}

.banner-left {
  width: 550px;
  padding: 50px 0px;
}

.logo {
  font-size: 32px;
  margin: 0;
}

.logo .green {
  color: #2ecc71;
}

.subtitle {
  font-size: 20px;
  color: #333;
  margin: 10px 0;
  padding: 20px 0px;
}

.desc {
  font-size: 15px;
  color: #666;
  max-width: 400px;
  padding: 10px 0px;
}

.banner-right {
  width: 310px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.banner-right .sesr {
  position: absolute;
  bottom: 3px;
  width: 300px;
}

.banner-right img {
  max-width: 320px;
}

.features {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
  padding: 40px 0px;
}

.feature {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 220px;
}

.feature img {
  width: 50px;
  height: 50px;
  background: #33a87e1a;
  padding: 10px;
  border-radius: 30px;
}
.feature strong {
  font-size: 14px;
}
.feature p {
  margin: 4px 0 0;
  font-size: 15px;
  color: #555;
}

/* main9 */
.main9 {
  width: 100%;
}
.main9 .container {
  width: 1400px;
  margin: 0 auto;
}
.main9 .container .head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
}
.main9 .container .head p {
  color: #008839;
  font-size: 20px;
}
.main9 .container .box {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
  padding: 50px 0px;
}
.main9 .container .box img:nth-child(7) {
  padding: 5px 50px;
  border: 1.5px solid rgba(128, 128, 128, 0.291);
  border-radius: 10px;
}

@media screen and (max-width: 1400px) {
  .banner-container {
    width: 100%;
  }
  .banner-top {
    width: 95%;
  }
  .main9 .container {
    width: 95%;
  }
}

@media screen and (max-width: 460px) {
  .banner-right .sesr {
    width: 300px;
  }
  .banner-right img {
    max-width: 220px;
  }
}
</style>
