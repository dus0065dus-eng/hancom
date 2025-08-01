const visual_list = new Swiper(".visual_list", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
        clickable: true
    },
    loop: true,
})

const products_list = new Swiper(".products_list", {
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    slidesPerView: 1, //한 줄에 보이는 슬라이드 갯수
    spaceBetween: 30,

    breakpoints: {
        1054: {
            slidesPerView: 3,
        },
        740: {
            slidesPerView: 2,
        }

    }
})