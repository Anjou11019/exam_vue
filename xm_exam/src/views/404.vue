<template>
    <div class="not-found">
        <div>
            <img src="@/assets/img/404.png" alt="">
            <div class="back-home"><a href="/">返回主页</a></div>
        </div>
    </div>
</template>

<style>
    img{
        width: 100%;
        height: 50%;
    }
    .not-found{
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .back-home{
        text-align: center;
        padding: 20px 0 ;
        font-size: 20px;
        color: #333;
    }

</style>