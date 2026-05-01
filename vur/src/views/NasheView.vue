<template>
  <div>
    <div class="main">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.1012483199415!2d71.60294547585815!3d41.001157071351535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bb4b834af0b247%3A0x7467730b5535dc34!2sYangi%20O&#39;zbekiston%20-%20Yoshlar%20ziyo%20maskani!5e0!3m2!1sen!2s!4v1752744665742!5m2!1sen!2s"
        width="600"
        height="450"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </div>
</template>
<script>
export default {};
</script>
<style scoped>
.main{
    width: 100%;
    text-align: center;
    padding: 50px;
}
iframe{
    width: 90%;
    height: 600px;
}

@media screen and (max-width:500px) {
    iframe{
        height: 300px;
    }
}
</style>
