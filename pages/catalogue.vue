<template>
    <div id="catalogue" class="_container">
        <aside></aside>
        <main>
            <div class="filterBlock">
                <div class="search">
                    <img src="/static/icons/search.svg" alt="">
                    <input type="text" placeholder="Поиск по названию">
                </div>
                <div class="select">
                    <div class="pokr" @click="turnOnSelect(1)"></div>
                    <label for="">
                        <span>По цене</span>
                        <img src="/static/icons/arrow-down.svg" alt="">
                    </label>
                    <div class="items" :class="selectActive === 1 ? 'active' : ''">
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                    </div>
                </div>
                <div class="select">
                    <div class="pokr" @click="turnOnSelect(2)"></div>
                    <label for="">
                        <span>Категория</span>
                        <img src="/static/icons/arrow-down.svg" alt="">
                    </label>
                    <div class="items" :class="selectActive === 2 ? 'active' : ''">
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                    </div>
                </div>
                <div class="select">
                    <div class="pokr" @click="turnOnSelect(3)"></div>
                    <label for="">
                        <span>Тип доставки</span>
                        <img src="/static/icons/arrow-down.svg" alt="">
                    </label>
                    <div class="items" :class="selectActive === 3 ? 'active' : ''">
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                        <div class="item">Lorem, ipsum dolor.</div>
                    </div>
                </div>
            </div>
            <div class="wrapper">
                <div class="item" v-for="item of arr" :key="item">
                    <img :src="item.main_image" alt="">
                    <div class="disc">
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.price }}</p>
                        <button>Добавить в корзину</button>
                        <div class="added">
                            <div class="nav">
                                <div class="plus">
                                    <img src="/static/icons/plus.svg" alt="">
                                </div>
                                <div class="val"><input type="text" value="1"></div>
                                <div class="minus">
                                    <img src="/static/icons/minus.svg" alt="">
                                </div>
                            </div>
                            <button>Убрать из корзины</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectActive: 0,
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
        turnOnSelect(param) {
            this.selectActive = this.selectActive === param ? 0 : param
        },
        handleClickOutside(event) {
            const selects = this.$el.querySelectorAll('.select')
            let clickedInside = false

            selects.forEach(select => {
                if (select.contains(event.target)) {
                    clickedInside = true
                }
            })

            if (!clickedInside) {
                this.selectActive = 0
            }
        }
    },
    mounted() {
        document.addEventListener('click', this.handleClickOutside)
    },
    beforeUnmount() {
        document.removeEventListener('click', this.handleClickOutside)
    },
}
</script>

<style></style>