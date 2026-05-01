<template>
    <div class="erors">
        <img src="../assets/404.svg" alt="">
        <h1>Страница не найдена</h1>
        <p>К сожалению, запрошенная вами страница не найдена. <br>
            Пожалуйста, вернитесь на главную страницу</p>
            <button>Домой</button>
    </div>
</template>
<script>
export default {
    
}
</script>
<style scoped>
    .erors{
        width: 400px;
        height: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: 0 auto;
        justify-content: space-around;
        margin-bottom: 10px;
        margin-top: 10px;
    }
    .erors button{
        width:155px;
        height: 45px;
        border: 1px solid #33A87E;
        border-radius: 10px;
        padding: 10px;
        background-color: #33A87E;
        color: #fff;
    }
    .erors button:hover{
        background: none;
        color: #33A87E;
        transition-duration: 0.4s;
    }
</style>