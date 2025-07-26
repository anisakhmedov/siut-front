<template>
  <div id="carousel">
    <div class="nav">
      <div class="arrows">
        <div class="left" @click="prevSlide">
          <img src="/static/icons/arrow.svg" alt="Previous">
        </div>
        <div class="right" @click="nextSlide">
          <img src="/static/icons/arrow.svg" alt="Next">
        </div>
      </div>
      <div class="dots">
        <div
          v-for="(item, index) in slideCount"
          :key="index"
          class="dot"
          :class="{ active: currentDot === index }"
          @click="goToSlide(index)"
        ></div>
      </div>
    </div>
    <div
      class="wrapper"
      ref="wrapper"
      @scroll="handleScroll"
      @mousedown="startDragging"
    >
      <!-- Последний слайд как клон в начале -->
      <div class="item" :key="`clone-last`">
        <img :src="`https://api.slingacademy.com/public/sample-photos/${slideCount}.jpeg`" alt="Slide" loading="lazy">
      </div>
      <!-- Основные слайды -->
      <div
        v-for="(image, index) in slideCount"
        :key="index"
        class="item"
      >
        <img :src="`https://api.slingacademy.com/public/sample-photos/${index + 1}.jpeg`" alt="Slide" loading="lazy">
      </div>
      <!-- Первый слайд как клон в конце -->
      <div class="item" :key="`clone-first`">
        <img :src="`https://api.slingacademy.com/public/sample-photos/1.jpeg`" alt="Slide" loading="lazy">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      slideCount: 6, // Количество основных слайдов
      currentSlide: 1, // Текущий слайд (с учётом клона в начале)
      currentDot: 0, // Текущая активная точка (0-based для отображения)
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      isTransitioning: false, // Флаг для предотвращения множественных переходов
      autoScrollInterval: null // Интервал для автопрокрутки
    }
  },
  methods: {
    prevSlide() {
      if (this.isTransitioning) return
      this.currentSlide--
      this.currentDot = (this.currentDot - 1 + this.slideCount) % this.slideCount
      this.scrollToSlide(this.currentSlide, true)
    },
    nextSlide() {
      if (this.isTransitioning) return
      this.currentSlide++
      this.currentDot = (this.currentDot + 1) % this.slideCount
      this.scrollToSlide(this.currentSlide, true)
    },
    goToSlide(index) {
      if (this.isTransitioning) return
      this.currentSlide = index + 1 // Смещение из-за клона в начале
      this.currentDot = index
      this.scrollToSlide(this.currentSlide, true)
    },
    scrollToSlide(index, smooth = false) {
      const wrapper = this.$refs.wrapper
      if (wrapper) {
        const slideWidth = wrapper.offsetWidth
        wrapper.scrollTo({
          left: index * slideWidth,
          behavior: smooth ? 'smooth' : 'auto'
        })
      }
    },
    handleScroll() {
      const wrapper = this.$refs.wrapper
      if (wrapper && !this.isDragging && !this.isTransitioning) {
        const slideWidth = wrapper.offsetWidth
        const scrollPosition = wrapper.scrollLeft
        const newIndex = Math.round(scrollPosition / slideWidth)
        
        // Проверка перехода через границы
        if (newIndex === 0) {
          // Достигли клона последнего слайда в начале
          this.isTransitioning = true
          this.currentSlide = this.slideCount
          this.currentDot = this.slideCount - 1
          this.$nextTick(() => {
            this.scrollToSlide(this.currentSlide)
            this.isTransitioning = false
          })
        } else if (newIndex === this.slideCount + 1) {
          // Достигли клона первого слайда в конце
          this.isTransitioning = true
          this.currentSlide = 1
          this.currentDot = 0
          this.$nextTick(() => {
            this.scrollToSlide(this.currentSlide)
            this.isTransitioning = false
          })
        } else {
          this.currentSlide = newIndex
          this.currentDot = newIndex - 1 // Смещение для точек
        }
      }
    },
    startDragging(event) {
      const wrapper = this.$refs.wrapper
      if (wrapper) {
        this.isDragging = true
        this.startX = event.pageX - wrapper.offsetLeft
        this.scrollLeft = wrapper.scrollLeft
      }
    },
    stopDragging() {
      this.isDragging = false
    },
    drag(event) {
      if (!this.isDragging) return
      event.preventDefault()
      const wrapper = this.$refs.wrapper
      const x = event.pageX - wrapper.offsetLeft
      const walk = (x - this.startX) * 2
      wrapper.scrollLeft = this.scrollLeft - walk
    },
    startAutoScroll() {
      this.autoScrollInterval = setInterval(() => {
        this.nextSlide()
      }, 5000) // 5000 мс = 5 секунд
    },
    stopAutoScroll() {
      if (this.autoScrollInterval) {
        clearInterval(this.autoScrollInterval)
        this.autoScrollInterval = null
      }
    }
  },
  mounted() {
    window.addEventListener('mousemove', this.drag)
    window.addEventListener('mouseup', this.stopDragging)
    this.scrollToSlide(this.currentSlide)
    this.startAutoScroll() // Запускаем автопрокрутку
  },
  beforeUnmount() {
    window.removeEventListener('mousemove', this.drag)
    window.removeEventListener('mouseup', this.stopDragging)
    this.stopAutoScroll() // Очищаем интервал автопрокрутки
  }
}
</script>

<style scoped>
#carousel {
  width: 100%;
  height: 800px;
  position: relative;
}

.arrows {
  width: 100%;
  position: absolute;
  padding: 32px;
  display: flex;
  justify-content: space-between;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.left,
.right {
  width: 52px;
  height: 52px;
  display: flex;
  justify-content: center;
  border-radius: 5px;
  align-items: center;
  background-color: white;
  cursor: pointer;
}

.right {
  transform: rotate(180deg);
}

.dots {
  display: flex;
  position: absolute;
  bottom: 0%;
  left: 50%;
  background-color: transparent;
  transform: translate(-50%, -50%);
  gap: 10px;
}

.dot {
  background-color: #A6A6A6;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  cursor: pointer;
}

.dot.active {
  background-color: white;
}

.wrapper {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  height: 100%;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

.wrapper::-webkit-scrollbar {
  height: 0;
}

.item {
  width: 100%;
  height: 100%;
  flex: 0 0 100%;
  scroll-snap-align: start;
}

.item img {
  width: 100vw;
  height: 100%;
  object-fit: cover;
}
</style>