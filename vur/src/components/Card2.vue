<!-- <template>
  <div>
    <div class="box">
      <div class="text">
        <h1>Новинки</h1>
        <p>Смотреть все</p>
      </div>
      <div class="main-1">
        <div class="card">
          <div class="image-container">
            <img src="../assets//image 9 (2).png" alt="iPhone 11" />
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
            <img src="../assets//image 9 (3).png" alt="iPhone 11" />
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
            <img src="../assets//image 9.png" alt="iPhone 11" />
            <i class="bxr bx-heart"></i>
          </div>
          <div class="content">
            <div class="price">
              <span class="old-price">16 245 000 UZS</span>
              <span class="discount">-15%</span>
              <span class="new-price"
                ><p>12 541
 <sup>000</sup> UZS</p></span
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

        <div class="card">
          <div class="image-container">
            <img src="../assets//image 9 (1).png" alt="iPhone 11" />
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
      </div>
    </div>
  </div>
</template>
<script>
export default {};
</script>
<style scoped>
.box {
  width: 1400px;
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
</style> -->

<template>
  <div>
    <div class="box">
      <div class="text">
        <h1>Новинки</h1>
        <p>Смотреть все</p>
      </div>
      <div class="main-1">
        <div class="card" v-for="(product, index) in products" :key="index">
          <div class="image-container">
            <img :src="product.image" :alt="product.title" />
            <i
              :class="['bx', product.liked ? 'bxs-heart' : 'bx-heart']"
              @click="toggleLike(index)"
            ></i>
          </div>
          <div class="content">
            <div class="price">
              <span class="old-price" v-if="product.oldPrice">{{
                product.oldPrice
              }}</span>
              <span class="discount" v-if="product.discount">{{
                product.discount
              }}</span>
              <span class="new-price">
                <p>{{ product.newPrice }}</p>
              </span>
            </div>
            <div class="rating">
              <span class="stars">{{ product.stars }}</span>
              <span class="count">{{ product.count }}</span>
            </div>
            <div class="title">{{ product.title }}</div>
            <button class="add-to-cart" @click="openModal(product)">
              🛒 В корзину
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" v-if="showModal" @click.self="closeModal">
      <div class="modal">
        <h3>{{ modalProduct.title }}</h3>
        <img :src="modalProduct.image" alt="" />
        <p><b>Narxi:</b> {{ modalProduct.newPrice }}</p>
        <button @click="closeModal">Yopish</button>
      </div>
    </div>
  </div>
</template>

<script>
import img1 from "../assets/image 9.png";
import img2 from "../assets/image 9 (1).png";
import img3 from "../assets/image 9 (2).png";
import img4 from "../assets/image 9 (3).png";
export default {
  data() {
    return {
      showModal: false,
      modalProduct: {},
      products: [
    
           {
          image: img3,
          oldPrice: "1 345 000 UZS",
          discount: "-5%",
          newPrice: "1 244 000 UZS",
          stars: "★★★☆☆",
          count: 149,
          title: "Наушники Xiaomi Mi True Wireless",
          liked: false,
        },
          {
          image: img4,
          oldPrice: "",
          discount: "",
          newPrice: "92 000 UZS",
          stars: "★★★★★",
          count: 476,
          title: "Машинка Xiaomi  Deerma",
          liked: false,
        },
        {
          image: img1,
          oldPrice: "16 245 000 UZS",
          discount: "-15%",
          newPrice: "12 541 000 UZS",
          stars: "★★☆☆☆",
          count: 245,
          title: "Смартфон Apple iPhone 11 128GB",
          liked: false,
        },
        {
          image: img2,
          oldPrice: "",
          discount: "",
          newPrice: "2 390 000 UZS",
          stars: "★★★★☆",
          count: 86,
          title: "Умные часы Xiaomi Haylou Solar LS05, черный",
          liked: false,
        },
     
      
      ],
    };
  },
  methods: {
    toggleLike(index) {
      this.products[index].liked = !this.products[index].liked;
    },
    openModal(product) {
      this.modalProduct = product;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },
  },
};
</script>

<style scoped>
.box {
  width: 1400px;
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
  height: 390px;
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
.text {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0px;
}
.text p {
  color: #29795c;
  font-size: 20px;
}
.text h1 {
  font-size: 25px;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4); /* Blur background */
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal {
  background-color: #fff;
  padding: 30px 25px;
  border-radius: 16px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  animation: fadeIn 0.3s ease-in-out;
}

.modal img {
  max-width: 100px;
  margin-bottom: 10px;
  border-radius: 12px;
}

.modal h3 {
  margin-bottom: 10px;
  font-size: 18px;
  color: #333;
}

.modal p {
  font-size: 16px;
  margin-bottom: 20px;
}

.modal button {
  background-color: #21a366;
  color: white;
  padding: 10px 18px;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease-in-out;
}

.modal button:hover {
  background-color: #1e8f57;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ...bor kodlaringiz yuqoridagi holatda qoladi... */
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
  color: #999;
  cursor: pointer;
  transition: color 0.2s;
}
.image-container img {
  max-width: 100%;
  height: auto;
}
.image-container i.bxs-heart {
  color: red;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4); /* blur effect */
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.modal {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  max-width: 400px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}
.modal img {
  width: 100px;
  margin-bottom: 10px;
}
.modal button {
  background-color: #21a366;
  color: white;
  padding: 8px 15px;
  border: none;
  margin-top: 15px;
  border-radius: 6px;
  cursor: pointer;
}
.modal button:hover {
  background-color: #1e8f57;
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
  font-size: 15px;
  margin-bottom: 10px;
  color: #333;
  font-weight: bold;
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
.add-to-cart:focus {
  outline: none;
}
.add-to-cart:active {
  transform: scale(0.98);
}
@media (max-width: 1400px) {
  .box {
    width: 98%;
  }
}
@media (max-width: 400px) {
  .card {
    width: 90%;
    margin: 10px 0;
  }
  .text h1 {
    font-size: 20px;
  }
  .text p {
    font-size: 16px;
  }
}



</style>
