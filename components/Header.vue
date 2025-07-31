<template>
    <div id="Header" class="_container">
        <div class="logo">
            <img src="/static/icons/logo.png" alt="">
        </div>
        <nav>
            <NuxtLink to="">Тележки</NuxtLink>
            <NuxtLink to="">Саженцы</NuxtLink>
            <NuxtLink to="">Для сада</NuxtLink>
            <NuxtLink to="">Доставка</NuxtLink>
            <div class="search">
                <img src="/static/icons/search.svg" class="icon">
                <div class="field">
                    <input type="text" placeholder="Введите текст">
                </div>
            </div>
        </nav>
        <div class="info">
            <NuxtLink to="">
                <img class="icon" src="/static/icons/language.svg">
            </NuxtLink>
            <NuxtLink to="">
                <img class="icon" src="/static/icons/telega.svg">
            </NuxtLink>
            <NuxtLink to="">
                <img class="icon" src="/static/icons/profile.svg">
            </NuxtLink>
            <NuxtLink to="">
                <img class="icon" src="/static/icons/aboutUs.svg">
            </NuxtLink>
            <div class="numbers">
                <a href="tel:+99891344421">+7 911 117 6548</a>
                <a href="tel:+99891344421">+7 911 117 6548</a>
            </div>
        </div>
    </div>
</template>

<script>
export default {

}
</script>

<style></style>