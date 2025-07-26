<template>
  <div id="mainPage">
    <Carousel />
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
