<template>
  <div>
    <div class="box">
      <div class="main-1">
<div class="card">
          <div class="image-container">
            <img src="../assets//image 172.png" alt="iPhone 11" />
            <i class="bxr bx-heart"></i>
          </div>
          <div class="content">
            <div class="price">
              <br /><br />
              <br /><br />

              <span class="new-price"><p>92 000 UZS</p></span>
            </div>
            <div class="rating">
              <span class="stars">★★★★★</span>
              <span class="count">476</span>
            </div>
            <div class="title">Машинка Xiaomi Deerma</div>
            <button class="add-to-cart">🛒 В корзину</button>
          </div>
        </div>


        <div class="card">
          <div class="image-container">
            <img src="../assets//image 176.png" alt="iPhone 11" />
            <i class="bxr bx-heart"></i>
          </div>
          <div class="content">
            <div class="price">
              <span class="old-price">1 345 000 UZS</span>
              <span class="discount">-5%</span>
              <span class="new-price"
                ><p>1 244 <sup>000</sup> UZS</p></span
              >
            </div>
            <div class="rating">
              <span class="stars">★★★☆☆</span>
              <span class="count">149</span>
            </div>
            <div class="title">
              Беспроводные наушники Xiaomi Mi True Wireless
            </div>
            <button class="add-to-cart">🛒 В корзину</button>
          </div>
        </div>
        
        <div class="card">
          <div class="image-container">
            <img src="../assets//image 173.png" alt="iPhone 11" />
            <i class="bxr bx-heart"></i>
          </div>
          <div class="content">
            <div class="price">
              <br /><br />
              <br /><br />

              <span class="new-price"
                ><p>2 390 <sup>000</sup> UZS</p></span
              >
            </div>
            <div class="rating">
              <span class="stars">★★★★☆</span>
              <span class="count">86</span>
            </div>
            <div class="title">Умные часы Xiaomi Haylou Solar LS05, черный</div>
            <button class="add-to-cart">🛒 В корзину</button>
          </div>
        </div>
        <div class="card">
          <div class="image-container">
            <img src="../assets//image 9.png" alt="iPhone 11" />
            <i class="bxr bx-heart"></i>
          </div>
          <div class="content">
            <div class="price">
              <span class="old-price">16 245 000 UZS</span>
              <span class="discount">-15%</span>
              <span class="new-price"
                ><p>12 541<sup>000</sup> UZS</p></span
              >
            </div>
            <div class="rating">
              <span class="stars">★★☆☆☆</span>
              <span class="count">245</span>
            </div>
            <div class="title">
              Смартфон Apple iPhone 11 128GB, чёрный, Slimbox
            </div>
            <button class="add-to-cart">🛒 В корзину</button>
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
.box {
  width: 1300px;
  height: auto;
  padding: 10px 0px;
  margin: 0 auto;
}

.main-1 {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
}
.card {
  width: 290px;
  border: 1px solid #ccc;
  border-radius: 12px;
  overflow: hidden;
  background-color: #fff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card span p {
  font-size: 22px;
  font-weight: bolder;
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
}

.image-container {
  background-color: #ffffff;
  text-align: center;
  position: relative;
  padding: 25px 0px;
}

.image-container i {
  position: absolute;
  top: 15px;
  right: 15px;
  font-size: 25px;
}
.image-container img {
  max-width: 100%;
  height: auto;
}

.content {
  padding: 12px;
  font-family: Arial, sans-serif;
}

.price {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.old-price {
  text-decoration: line-through;
  color: #999;
  font-size: 13px;
}

.discount {
  background-color: #e0f5e5;
  color: #008000;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
}
.count {
  color: #999;
  padding-left: 8px;
}
.new-price {
  font-weight: bold;
  color: #000;
  font-size: 15px;
}

.rating {
  color: #ffaa00;
  font-size: 14px;
  margin-bottom: 6px;
}

.title {
  font-size: 13px;
  margin-bottom: 10px;
  color: #333;
}

.add-to-cart {
  width: 100%;
  padding: 8px;
  background-color: #21a366;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;
}

.add-to-cart:hover {
  background-color: #1e8f57;
}

@media (max-width: 1400px) {
  .box {
    width: 98%;
  }
}
/* @media (max-width: 400px) {
  .card {
    width: 90%;
  }

  .title {
    font-size: 12px;
  }

  .new-price {
    font-size: 14px;
  }
} */
</style>
