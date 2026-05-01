<template>
  <div>
    <Navbar />

    <RouterView />
<Futer/>
  </div>




</template>
<script>
import Carusel from "./components/Carusel.vue";
import Futer from "./components/Futer.vue";
import Navbar from "./components/Navbar.vue";

export default {
  components: {
    Navbar,
    Carusel,
    Futer
  },
}
</script>
<style scoped>

</style>
