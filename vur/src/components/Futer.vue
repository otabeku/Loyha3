<template >
    <div>
       <!-- futer -->
  <footer>
    <div class="footer-top">
      <div class="col">
        <h3 class="logo"><img src="../assets//Vector (1).png" alt="" /></h3>
        <p class="phone">
          Телефон поддержки<br /><strong>(71) 207 77 88</strong>
        </p>
        <div class="social">
          <!-- <img src="facebook.png" alt="fb" />
        <img src="telegram.png" alt="tg" />
        <img src="instagram.png" alt="ig" /> -->
        </div>
      </div>

      <div class="col">
        <h4>Компания</h4>
        <ul>
          <li>B2B продажи</li>
          <li>О Техномарт</li>
          <li>Новости и обзоры</li>
          <li>Проверка IMEI</li>
        </ul>
      </div>

      <div class="col">
        <h4>Информация</h4>
        <ul>
          <li>Бесплатная доставка</li>
          <li>Бонусная система</li>
          <li>Работа в Техномарт</li>
          <li>Личный кабинет</li>
          <li>Контактные номера</li>
        </ul>
      </div>

      <div class="col">
        <h4>Помощь покупателю</h4>
        <ul>
          <li>Покупка в рассрочку</li>
          <li>Возврат товара</li>
          <li>Гарантия на товары</li>
          <li>Часто задаваемые вопросы</li>
        </ul>
      </div>

      <div class="col">
        <h4>Виды оплаты</h4>
        <div class="pay">
          <img src="../assets/Maestro.svg" alt="mc" />
          <img src="../assets/Visa.svg" alt="visa" />
          <br />
          <img src="../assets/PayPal.svg" alt="paypal" />
          <img src="../assets/Stripe.svg" alt="stripe" />
        </div>
      </div>
    </div>
  </footer>
  
  <div class="footer-bottom">
    <p>Доставка товаров осуществляется во все регионы.</p>
    <p>Все права защищены.</p>
  </div>  
    </div>
</template>
<script>
export default {
    
}
</script>
<style scoped>
    
/* futer */
footer {
  font-family: "Inter", sans-serif;
  background-color: #29795c;
  color: #fff;
  padding: 40px 20px;
  font-family: sans-serif;
  font-size: 14px;
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: center;
  gap: 30px;
  margin-bottom: 30px;
  font-family: "Inter", sans-serif;
}

.col {
  flex: 1 1 150px;
  min-width: 150px;
}

.logo {
  font-size: 22px;
  margin-bottom: 10px;
}

.phone {
  margin: 10px 0;
}

.social img {
  width: 24px;
  margin-right: 10px;
}

.col h4 {
  margin-bottom: 10px;
  font-size: 16px;
}

.col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.col ul li {
  margin-bottom: 6px;
  cursor: pointer;
}

.col ul li:hover {
  text-decoration: underline;
}

.pay img {
  width: 40px;
  margin: 5px;
}

.footer-bottom {
  text-align: center;
  font-size: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: 15px;
  background-color: #29795c;
  color: #fff;
}
</style>