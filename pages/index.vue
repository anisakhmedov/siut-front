<template>
  <div id="mainPage">
    <Carousel />
    <div class="categories">
        <div class="title">
          <div class="none"></div>
          <p>Категории</p>
          <NuxtLink to="">
              Открыть каталог
          </NuxtLink>
        </div>
        <div class="items">
          <NuxtLink to="" class="item">
            <div class="image">
              <img src="/static/images/4.jpg" alt="">
            </div>
            <NuxtLink to="" class="link">Саженцы</NuxtLink>
          </NuxtLink>
        </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  data() {
    return {
      images: [
        1, 2, 3, 4, 5, 6, 7
      ]
    }
  },
  methods: {
    carouselScroll() {
      console.log(event.target);
      
    }
  }
}
</script>
