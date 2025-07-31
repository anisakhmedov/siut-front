<template>
  <div id="mainPage">
    <Carousel />
    <div class="_container categories">
      <div class="title">
        <div class="none"></div>
        <p>Категории</p>
      </div>
      <div class="items">
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/5.jpg" alt="">

          </div>
          <p> Саженцы </p>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/7.jpg" alt="">
          </div>
          <p> Тележки </p>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/28.jpg" alt="">
          </div>
          <p> Голубика </p>
        </NuxtLink>
        <NuxtLink to="" class="item">
          <div class="image">
            <img src="/static/images/3.jpg" alt="">
          </div>
          <p> Прочее </p>
        </NuxtLink>

      </div>
    </div>
    <div class="_container products">
      <div class="title">
        <div class="none"></div>
        <p>Категории</p>
      </div>
      <div class="items">
        <NuxtLink to="" class="item" v-for="item of arr" :key="item">
          <img :src="item.main_image" alt="">
          <div class="disc">
            <p>{{ item.title }}</p>
            <span>{{ item.price }}</span>
          </div>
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
      arr: [
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        },
        {
          title: "Lorem ipsum dolor sit amet Mauris sit. Mauris metus vel pellentesque sit.",
          price: "От 4 000₽ / 1 штука",
          main_image: '/_nuxt/static/images/5.jpg'
        }
      ]
    }
  },
  methods: {
  }
}
</script>
