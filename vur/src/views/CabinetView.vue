<template>
  <div>
    <div class="mian">
      <div class="container">
        <div class="head">
          <p>Главная < Личный кабинет < <b>Профиль</b></p>
        </div>
        <div class="box">
          <div class="roter">
            <ul>
              <!-- <li><router-link>Профиль</router-link></li>
              <li><router-link>Мои заказы</router-link></li>
              <li><router-link>Мои адреса</router-link></li>
              <li><router-link>Уведомление (3)</router-link></li> -->
            </ul>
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
.mian {
  width: 100%;
padding: 30px 0px;
}
.mian .container {
  width: 1200px;
  margin: 0 auto;
}
.mian .container .box .roter{
  padding: 40px 0px;
}
.mian .container .box .roter ul {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
}
.mian .container .box .roter ul li{
  list-style: none;
  font-size: 20px;
  padding: 20px 0px;
  transition: all 2s ease;
}
.mian .container .box .roter ul li a {
  text-decoration: none;
  color: #000;
}
.mian .container .box .roter ul li:hover {
border-bottom: 1px solid green;
}



</style>
