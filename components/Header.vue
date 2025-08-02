<template>
  <div id="Header" class="_container">
    <div class="logo">
      <img src="/static/icons/logo.png" alt="">
    </div>
    <nav>
      <NuxtLink :to="$localePath({ path: '/catalogue', query: { category: 'carts' } })">Тележки</NuxtLink>
      <NuxtLink :to="$localePath({ path: '/catalogue', query: { category: 'blueberry' } })">Голубика</NuxtLink>
      <NuxtLink :to="$localePath({ path: '/catalogue', query: { category: 'plants' } })">Растения</NuxtLink>
      <NuxtLink :to="$localePath({ path: '/catalogue', query: { category: 'garden' } })">Для Сада</NuxtLink>

      <NuxtLink :to="$localePath('/delivery')">Доставка</NuxtLink>
      <div class="search">
        <img src="/static/icons/search.svg" class="icon">
        <div class="field">
          <input type="text" placeholder="Введите текст">
        </div>
      </div>
    </nav>
    <div class="info">
      <div class="languages">
        <div class="main">
          <img class="icon" src="/static/icons/language.svg">
        </div>
        <div class="langs">
          <NuxtLink :to="$switchLocalePath('ru')">RUS</NuxtLink>
          <NuxtLink :to="$switchLocalePath('en')">ENG</NuxtLink>
        </div>
      </div>
      <NuxtLink :to="$localePath('/carts')">
        <img class="icon" src="/static/icons/telega.svg">
      </NuxtLink>
      <!-- <NuxtLink :to="localePath('/profile')">
        <img class="icon" src="/static/icons/profile.svg">
      </NuxtLink> -->
      <NuxtLink :to="$localePath('/aboutUs')">
        <img class="icon" src="/static/icons/aboutUs.svg">
      </NuxtLink>
      <div class="numbers">
        <a href="tel:+79111176548">+7 911 117 6548</a>
        <a href="tel:+79111176548">+7 911 117 6548</a>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
