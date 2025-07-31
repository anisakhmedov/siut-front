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
            <img src="/static/images/5.jpg" alt="">
          </div>
          <NuxtLink to="" class="link">Саженцы</NuxtLink>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/7.jpg" alt="">
          </div>
          <NuxtLink to="" class="link">Тележки</NuxtLink>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/28.jpg" alt="">
          </div>
          <NuxtLink to="" class="link">Голубика</NuxtLink>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/3.jpg" alt="">
          </div>
          <NuxtLink to="" class="link">Прочее</NuxtLink>
        </NuxtLink>
      </div>
    </div>
    <div class="products">
      <div class="title">
        <div class="none"></div>
        <p>Категории</p>
        <NuxtLink to="">
          Открыть каталог
        </NuxtLink>
      </div>
      <div class="items">
        <div class="item" v-for="item of images" :key="item">
          
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  data() {
    return {
      arr: [
        {
          title: "Lorem impsun dolor",
          price: "2000",
          images: ['https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg', 'https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg', 'https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg', 'https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg', 'https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg', 'https://api.slingacademy.com/public/sample-photos/IMAGE.jpeg']
        }
      ]
    }
  },
  methods: {
  }
}
</script>
