<template>
  <div>
    <div class="main">
      <div class="container">
        <div class="head">
          <h1>Поиск по категориям</h1>
        </div>
        <div class="box">
          <div class="card">
            <section>
              <img src="../assets/1.png" alt="" />
            </section>
            <p>Смартфоны, гаджеты, аксессуары</p>
          </div>
          <div class="card">
            <section>
              <img src="../assets/2 (2).png" alt="" />
            </section>
            <p>Ноутбуки, принтеры,
компьютеры</p>
          </div>
          <div class="card">
            <section>
              <img src="../assets/3.png" alt="" />
            </section>
            <p>Телевизоры, <br>
фото-видео и аудио</p>
          </div>
          <div class="card">
            <section>
              <img src="../assets/4.png" alt="" />
            </section>
            <p>Бытовая техника</p>
          </div>
          <div class="card">
            <section>
              <img src="../assets/5.png" alt="" />
            </section>
            <p>Мебель</p>
          </div>
          <div class="card">
            <section>
              <img src="../assets/6.png" alt="" />
            </section>
            <p>Спорт товары</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {};
</script>
<style scoped>
.main {
  width: 100%;
  padding: 20px 0px;
}
.main .container {
  width: 1400px;
  margin: 0 auto;
}
.main .container .box {
  display: flex;
  align-items: start;
  justify-content: space-around;
  gap: 10px;
  flex-wrap: wrap;
  padding: 50px 0px;
}
.main .container .box .card {
  width: 200px;
  text-align: center;
  position: relative;
}
.main .container .box .card section {
  width: 120px;
  height: 120px;
  border: 20px solid #e3e3e3;
  border-radius: 100%;
  margin: 0 auto;
  transition: all 1s ease;
}
.main .container .card:hover section {
  border-color: #33a87e;
}
.main .container .box .card img {
  position: absolute;
  left: 60px;
  top: 15px;
}
.main .container .box .card:nth-child(2) img{
   position: absolute;
  left: 60px;
  top: 25px;
} 
.main .container .box .card:nth-child(3) img{
   position: absolute;
  left: 50px;
  top: 10px;
}

.main .container .box .card:nth-child(4) img{
   position: absolute;
  left: 65px;
  top: 18px;
}
.main .container .box .card:nth-child(5) img{
   position: absolute;
  left: 50px;
  top: 35px;
}
.main .container .box .card:nth-child(6) img{
   position: absolute;
  left: 48px;
  top: 20px;
}
.main .container .box .card p {
  font-size: 20px;
  padding: 10px 0px;
}


@media screen and (max-width:1400px) {
  .main{
    width: 100%;
  }
  .main .container{
    width: 95%;
  }
}
</style>
