<template>
  <div class="container">
    <h2>Сравнение</h2>
    <div class="compare">
          <!-- 1-tel -->
      <div class="product">
        <ul>
          <li><b>Рейтинг</b> </li>
          <li><b>Объем оперативной памяти:</b> </li>
          <li><b>Фронтальная камера</b></li>
          <li><b>Объем встроенной памяти</b> </li>
          <li><b>Слот для карт памяти</b> </li>
          <li><b>Стандарт</b> </li>
          <li><b>Wi-Fi</b> </li>
          <li><b>Тип дисплея</b> </li>
          <li><b>Тип аккумулятора</b></li>
          <li><b>Высота</b> </li>
          <li><b>Емкость аккумулятора</b>  </li>
          <li><b>Вес</b>  </li>
          <li><b>Видеопроцессор</b>  </li>
        </ul>
      </div>
      <!-- 1-tel -->
      <div class="product">
        <img src="../assets/image 173.png" alt="Phone">
        <p class="title">Смартфон Xiaomi Redmi Note 11 6 <br> GB 128GB Графитово-серый</p>
        <p class="price">2 390 000 <span>UZS</span></p>
        <p class="rating">⭐️⭐️⭐️⭐️⭐️</p>
        <ul>
          <li> 6 GB</li>
          <li>13 MP</li>
          <li>128 GB</li>
          <li> microSDXC</li>
          <li> GSM / HSPA / LTE</li>
          <li> Wi-Fi 802.11</li>
          <li> AMOLED</li>
          <li> Li-Po</li>
          <li> 5.0, A2DP, LE</li>
          <li> 5000 mAh</li>
          <li> 179 g</li>
          <li> Adreno 610</li>
        </ul>
      </div>

      <!-- 2-tel -->
      <div class="product">
        <img src="../assets/image 176.png" alt="Phone">
        <p class="title">Смартфон Samsung Galaxy A32 6 GB 128GB</p>
        <p class="price">2 390 000 <span>UZS</span></p>
        <p class="rating">⭐️⭐️⭐️⭐️</p>
        <ul>
          <li> 4 GB</li>
          <li> 20 MP</li>
          <li> 64 GB</li>
          <li> microSD</li>
          <li> GSM, 3G, 4G LTE</li>
          <li> Wi-Fi 802.11</li>
          <li> Super AMOLED</li>
          <li> Li-Ion</li>
          <li> Bluetooth 5.0</li>
          <li> 3300 mAh</li>
          <li> 184 g</li>
          <li> Mali-G52 MC2</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CompareTable"
};
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 20px auto;
  font-family: Arial, sans-serif;
  padding: 20px 20px;
}

h2 {
  font-size: 22px;
  margin-bottom: 15px;
}

.compare {
  display: flex;
  align-items: end;
  gap: 20px;
  flex-wrap: wrap;
  background: #fff;
  border: 1px solid #ddd;
}
.product:nth-child(1){
    height:auto ;
}
.product {
  width: 300px;
  height: 716px;
  border: 1px solid #eee;
  padding: 10px;
  transition: 0.3s;
  background: #fafafa;
  text-align: center;
}

.product:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.product img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

.title {
  font-size: 14px;
  color: #000000;
  min-height: 40px;
  font-weight: bold;
  text-align: center;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #000;
  margin: 5px 0;
}

.price span {
  font-size: 12px;
  color: #666;
}

.rating {
  color: orange;
  margin-bottom: 10px;
}

ul {
  list-style: none;
  padding: 0;
  font-size: 12px;
  color: #555;
  line-height: 30px;
  text-align:start;
}

ul li {
  margin-bottom: 4px;
}

ul b {
  color: #333;
}
</style>