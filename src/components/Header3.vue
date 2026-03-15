<script setup>
import { ref, computed, watch, nextTick } from "vue"
import { useI18n } from "vue-i18n"
import gsap from "gsap"

const { locale } = useI18n()
const isMenuOpen = ref(false)
const menuRef = ref(null)
const linksRef = ref([])

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

// языки, которые реально есть в i18n
const languages = ["en", "ge"]

// для UI (EN / KA)
const nextLanguage = computed(() =>
    locale.value === "en" ? "ge" : "en"
)

const toggleLanguage = () => {
  locale.value = locale.value === "en" ? "ge" : "en"
  localStorage.setItem("lang", locale.value)
}
let tl

watch(isMenuOpen, async (open) => {
  await nextTick()

  if (open) {
    tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    // раскрытие панели
    tl.fromTo(
        menuRef.value,
        {
          clipPath: "inset(0 0 100% 0)",
          scale: 0.98,
          opacity: 0
        },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          opacity: 1,
          duration: 0.6
        }
    )

    // пункты меню (stagger как в reactbits)
    tl.fromTo(
        linksRef.value,
        {
          y: 32,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5
        },
        "-=0.3"
    )
  } else {
    tl?.reverse()
  }
})

</script>

<template>
  <header class="header">
    <div class="logo">
      <svg xmlns="http://www.w3.org/2000/svg" width="241" height="48" viewBox="0 0 241 48" fill="none">
        <path d="M112.554 25.8065V26.3009C112.554 31.7969 109.554 34.6673 103.804 34.6673H70.1943V5.87207H98.5431C104.298 5.87207 107.298 8.74247 107.298 14.2385V14.7329C107.298 16.4129 106.847 17.6033 105.777 18.5057C110.212 18.9137 112.554 20.9633 112.554 25.8065ZM76.2327 17.4401H98.5431C100.473 17.4401 101.255 16.4945 101.255 14.7329V14.2385C101.255 12.4337 100.53 11.7041 98.6007 11.7041H76.2903L76.2327 17.4401ZM106.516 25.8065C106.516 24.0017 105.738 23.0609 103.804 23.0609H76.2327V29.0081H103.804C105.734 29.0081 106.516 28.1057 106.516 26.3009V25.8065Z" fill="#1E3006"/>
        <path d="M154.189 20.0175V34.6671H126.666C115.909 34.6671 115.953 20.6271 126.666 20.6271H148.381V20.3823C148.381 18.5919 146.994 17.2911 145.276 17.2911L118.588 17.3391V11.9199H145.645C150.306 11.9199 154.189 15.2559 154.189 20.0175ZM148.381 25.9983H126.46C124.045 25.9983 124.089 29.2575 126.46 29.2575H148.381V25.9983Z" fill="#1E3006"/>
        <path d="M240.944 20.0175V34.6671H213.421C202.664 34.6671 202.707 20.6271 213.421 20.6271H235.136V20.3823C235.136 18.5919 233.749 17.2911 232.03 17.2911L205.342 17.3391V11.9199H232.4C237.061 11.9199 240.944 15.2559 240.944 20.0175ZM235.131 25.9983H213.209C210.795 25.9983 210.838 29.2575 213.209 29.2575H235.131V25.9983Z" fill="#1E3006"/>
        <path d="M199.305 5.87695V34.6674H168.81C164.082 34.6674 160.218 31.2498 160.218 26.4785V19.6866C160.3 14.9922 164.02 11.9106 168.666 11.9106H193.429L193.468 5.88175H199.305V5.87695ZM193.429 17.0898H169.18C167.452 17.0898 166.055 18.4098 166.055 20.2194V26.061C166.055 27.8706 167.452 29.1906 169.18 29.1906H193.429V17.0898Z" fill="#1E3006"/>
        <path d="M105.546 38.0665C105.157 37.7833 104.591 37.6777 103.895 37.6777H102.032V43.7065H102.935V41.3161H103.895C104.595 41.3161 105.162 41.2153 105.551 40.9273C105.944 40.6345 106.141 40.1689 106.141 39.4921C106.141 38.8153 105.944 38.3545 105.546 38.0665ZM104.97 40.2361C104.787 40.3801 104.485 40.4473 103.991 40.4473H102.935V38.5465H103.967C104.451 38.5465 104.763 38.6089 104.951 38.7529C105.133 38.8873 105.224 39.1129 105.224 39.4921C105.224 39.8761 105.138 40.1017 104.965 40.2409L104.97 40.2361Z" fill="#1E3006"/>
        <path d="M98.0967 41.5465C98.0967 42.0073 98.0151 42.3145 97.8231 42.5065C97.6311 42.6985 97.3095 42.8041 96.7767 42.8041C96.2055 42.8041 95.8839 42.7081 95.7063 42.5257C95.5239 42.3385 95.4567 42.0361 95.4567 41.5465V37.6777H94.5303V41.7385C94.5303 42.1417 94.5831 42.6361 94.8999 43.0345C95.2215 43.4329 95.7927 43.7113 96.7767 43.7113C97.7607 43.7113 98.3319 43.4377 98.6487 43.0345C98.9655 42.6361 99.0135 42.1417 99.0135 41.7385V37.6777H98.0967V41.5465Z" fill="#1E3006"/>
        <path d="M90.8918 38.5753C90.4502 38.0185 89.7638 37.6777 88.7894 37.6777C87.815 37.6777 87.1286 38.0185 86.687 38.5753C86.2502 39.1273 86.063 39.8761 86.063 40.6873C86.063 41.4985 86.2502 42.2473 86.687 42.7993C87.1286 43.3561 87.815 43.6921 88.7894 43.6921C89.7638 43.6921 90.4502 43.3513 90.8918 42.7993C91.3286 42.2473 91.5158 41.4985 91.5158 40.6873C91.5158 39.8761 91.3286 39.1273 90.8918 38.5753ZM90.1862 42.2281C89.903 42.6025 89.4566 42.8329 88.7894 42.8329C88.1174 42.8329 87.6758 42.6169 87.3926 42.2521C87.1094 41.8825 86.9798 41.3449 86.9798 40.6825C86.9798 40.0201 87.1094 39.4825 87.3926 39.1129C87.6758 38.7481 88.1174 38.5273 88.7894 38.5273C89.4614 38.5273 89.9078 38.7481 90.191 39.1129C90.4742 39.4825 90.599 40.0249 90.599 40.6825C90.599 41.3113 90.4742 41.8489 90.1862 42.2281Z" fill="#1E3006"/>
        <path d="M82.9575 43.5519C82.8711 43.4127 82.7511 43.0863 82.6839 42.7983L82.4967 41.9967C82.4007 41.5839 82.2231 41.2239 81.9735 40.9551C82.2087 40.8399 82.3959 40.6767 82.5303 40.4511C82.6839 40.1871 82.7607 39.8511 82.7607 39.4335C82.7607 38.7615 82.5639 38.3103 82.1655 38.0319C81.7767 37.7583 81.2151 37.6719 80.5143 37.6719H78.6519V43.7007H79.5543V41.2047H80.5143C80.7111 41.2047 80.9415 41.2575 81.1431 41.3919C81.3447 41.5263 81.5175 41.7471 81.5943 42.0927L81.7767 42.9087L81.8151 43.0767C81.8535 43.2399 81.9543 43.5423 82.0215 43.6479L82.0503 43.6911H83.0439L82.9575 43.5423V43.5519ZM81.5943 40.1535C81.4119 40.2831 81.1047 40.3407 80.6151 40.3407H79.5591V38.5455H80.5911C81.0759 38.5455 81.3879 38.5983 81.5799 38.7279C81.7575 38.8479 81.8535 39.0543 81.8535 39.4383C81.8535 39.8223 81.7671 40.0335 81.5991 40.1583L81.5943 40.1535Z" fill="#1E3006"/>
        <path d="M75.6327 40.2543H72.7863V41.1135H74.7159C74.7015 41.6223 74.5911 42.0447 74.3319 42.3423C74.0631 42.6543 73.6215 42.8463 72.9207 42.8463C72.2199 42.8463 71.7879 42.6207 71.5095 42.2511C71.2263 41.8767 71.1063 41.3391 71.1063 40.6911C71.1063 40.0431 71.2263 39.5055 71.5095 39.1263C71.7879 38.7567 72.2343 38.5263 72.9207 38.5263C73.4295 38.5263 73.8039 38.6319 74.0727 38.7903C74.3367 38.9487 74.5047 39.1695 74.5959 39.4143L74.6199 39.4767H75.5799L75.5415 39.3519C75.4647 39.1023 75.3063 38.6847 74.9127 38.3247C74.5191 37.9647 73.8999 37.6719 72.9207 37.6719C71.9415 37.6719 71.2599 38.0127 70.8183 38.5695C70.3815 39.1215 70.1943 39.8751 70.1943 40.6863C70.1943 41.4975 70.3815 42.2511 70.8183 42.8031C71.2599 43.3599 71.9463 43.7007 72.9207 43.7007C73.8951 43.7007 74.5767 43.4079 75.0183 42.9135C75.4599 42.4239 75.6423 41.7471 75.6423 41.0127C75.6423 40.7103 75.6423 40.5711 75.6375 40.3407V40.2495L75.6327 40.2543Z" fill="#1E3006"/>
        <path d="M53.9185 19.176C55.5361 17.8032 56.2225 16.0032 56.2225 13.4496V12.7008C56.2225 4.3584 51.6769 0 42.9601 0H21.5713L42.4081 21.3456H53.4289V43.5744C60.5089 42.7872 64.1905 38.5104 64.1905 31.008V30.2592C64.1905 22.9152 60.6433 19.8 53.9185 19.176Z" fill="#1E3006"/>
        <path d="M0 0V21.2304L21.336 0H0Z" fill="#1E3006"/>
        <path d="M0 21.4667V43.7051H21.4512V21.3467L0 21.4667Z" fill="#1E3006"/>
      </svg>
    </div>

    <div class="header__right">
      <div class="header__center">
        <button class="icon-button-2" type="button" onclick="window.location.href='tel:+995 500 500 255'">
          <div class="text-buttons">
            Get in Touch for purchase
          </div>
          <div class="text-buttons1">
            Get in Touch
          </div>
        </button>
      </div>
      <div class="contact">+995 500 500 255</div>

      <div class="actions">
        <button
            class="icon-button-lang"
            type="button"
            @click="toggleLanguage"
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="24" fill="#1E3006" fill-opacity="0.2"/>
            <path d="M24 34C22.6333 34 21.3417 33.7373 20.125 33.212C18.9083 32.6867 17.846 31.97 16.938 31.062C16.03 30.154 15.3133 29.0917 14.788 27.875C14.2627 26.6583 14 25.3667 14 24C14 22.6167 14.2627 21.321 14.788 20.113C15.3133 18.905 16.03 17.8467 16.938 16.938C17.846 16.0293 18.9083 15.3127 20.125 14.788C21.3417 14.2633 22.6333 14.0007 24 14C25.3833 14 26.6793 14.2627 27.888 14.788C29.0967 15.3133 30.1547 16.03 31.062 16.938C31.9693 17.846 32.686 18.9043 33.212 20.113C33.738 21.3217 34.0007 22.6173 34 24C34 25.3667 33.7373 26.6583 33.212 27.875C32.6867 29.0917 31.97 30.1543 31.062 31.063C30.154 31.9717 29.0957 32.6883 27.887 33.213C26.6783 33.7377 25.3827 34 24 34ZM24 31.95C24.4333 31.35 24.8083 30.725 25.125 30.075C25.4417 29.425 25.7 28.7333 25.9 28H22.1C22.3 28.7333 22.5583 29.425 22.875 30.075C23.1917 30.725 23.5667 31.35 24 31.95ZM21.4 31.55C21.1 31 20.8377 30.429 20.613 29.837C20.3883 29.245 20.2007 28.6327 20.05 28H17.1C17.5833 28.8333 18.1877 29.5583 18.913 30.175C19.6383 30.7917 20.4673 31.25 21.4 31.55ZM26.6 31.55C27.5333 31.25 28.3627 30.7917 29.088 30.175C29.8133 29.5583 30.4173 28.8333 30.9 28H27.95C27.8 28.6333 27.6127 29.246 27.388 29.838C27.1633 30.43 26.9007 31.0007 26.6 31.55ZM16.25 26H19.65C19.6 25.6667 19.5627 25.3377 19.538 25.013C19.5133 24.6883 19.5007 24.3507 19.5 24C19.4993 23.6493 19.512 23.312 19.538 22.988C19.564 22.664 19.6013 22.3347 19.65 22H16.25C16.1667 22.3333 16.1043 22.6627 16.063 22.988C16.0217 23.3133 16.0007 23.6507 16 24C15.9993 24.3493 16.0203 24.687 16.063 25.013C16.1057 25.339 16.168 25.668 16.25 26ZM21.65 26H26.35C26.4 25.6667 26.4377 25.3377 26.463 25.013C26.4883 24.6883 26.5007 24.3507 26.5 24C26.4993 23.6493 26.4867 23.312 26.462 22.988C26.4373 22.664 26.4 22.3347 26.35 22H21.65C21.6 22.3333 21.5627 22.6627 21.538 22.988C21.5133 23.3133 21.5007 23.6507 21.5 24C21.4993 24.3493 21.512 24.687 21.538 25.013C21.564 25.339 21.6013 25.668 21.65 26ZM28.35 26H31.75C31.8333 25.6667 31.896 25.3377 31.938 25.013C31.98 24.6883 32.0007 24.3507 32 24C31.9993 23.6493 31.9787 23.312 31.938 22.988C31.8973 22.664 31.8347 22.3347 31.75 22H28.35C28.4 22.3333 28.4377 22.6627 28.463 22.988C28.4883 23.3133 28.5007 23.6507 28.5 24C28.4993 24.3493 28.4867 24.687 28.462 25.013C28.4373 25.339 28.4 25.668 28.35 26ZM27.95 20H30.9C30.4167 19.1667 29.8127 18.4417 29.088 17.825C28.3633 17.2083 27.534 16.75 26.6 16.45C26.9 17 27.1627 17.571 27.388 18.163C27.6133 18.755 27.8007 19.3673 27.95 20ZM22.1 20H25.9C25.7 19.2667 25.4417 18.575 25.125 17.925C24.8083 17.275 24.4333 16.65 24 16.05C23.5667 16.65 23.1917 17.275 22.875 17.925C22.5583 18.575 22.3 19.2667 22.1 20ZM17.1 20H20.05C20.2 19.3667 20.3877 18.754 20.613 18.162C20.8383 17.57 21.1007 16.9993 21.4 16.45C20.4667 16.75 19.6373 17.2083 18.912 17.825C18.1867 18.4417 17.5827 19.1667 17.1 20Z" fill="#1E3006"/>
          </svg>
        </button>

        <button
            class="icon-button"
            type="button"
            aria-label="Open menu"
            @click="toggleMenu"
        >
          <span class="menu">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <div v-if="isMenuOpen" class="overlay" ref="menuRef">
    <div class="overlay__top">
      <div class="contact1 contact--dark">+995 500 500 255</div>
      <div class="overlay__actions">
        <button
            class="icon-button-lang1"
            type="button"
            @click="toggleLanguage"
        >
          <div style="width: 48px; height: 48px; background: rgba(255, 250, 243, 0.20); border-radius: 9999px; align-content: center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="23.5" stroke="#285CAE" stroke-opacity="0.2"/>
              <path d="M24 34C22.6333 34 21.3417 33.7373 20.125 33.212C18.9083 32.6867 17.846 31.97 16.938 31.062C16.03 30.154 15.3133 29.0917 14.788 27.875C14.2627 26.6583 14 25.3667 14 24C14 22.6167 14.2627 21.321 14.788 20.113C15.3133 18.905 16.03 17.8467 16.938 16.938C17.846 16.0293 18.9083 15.3127 20.125 14.788C21.3417 14.2633 22.6333 14.0007 24 14C25.3833 14 26.6793 14.2627 27.888 14.788C29.0967 15.3133 30.1547 16.03 31.062 16.938C31.9693 17.846 32.686 18.9043 33.212 20.113C33.738 21.3217 34.0007 22.6173 34 24C34 25.3667 33.7373 26.6583 33.212 27.875C32.6867 29.0917 31.97 30.1543 31.062 31.063C30.154 31.9717 29.0957 32.6883 27.887 33.213C26.6783 33.7377 25.3827 34 24 34ZM24 31.95C24.4333 31.35 24.8083 30.725 25.125 30.075C25.4417 29.425 25.7 28.7333 25.9 28H22.1C22.3 28.7333 22.5583 29.425 22.875 30.075C23.1917 30.725 23.5667 31.35 24 31.95ZM21.4 31.55C21.1 31 20.8377 30.429 20.613 29.837C20.3883 29.245 20.2007 28.6327 20.05 28H17.1C17.5833 28.8333 18.1877 29.5583 18.913 30.175C19.6383 30.7917 20.4673 31.25 21.4 31.55ZM26.6 31.55C27.5333 31.25 28.3627 30.7917 29.088 30.175C29.8133 29.5583 30.4173 28.8333 30.9 28H27.95C27.8 28.6333 27.6127 29.246 27.388 29.838C27.1633 30.43 26.9007 31.0007 26.6 31.55ZM16.25 26H19.65C19.6 25.6667 19.5627 25.3377 19.538 25.013C19.5133 24.6883 19.5007 24.3507 19.5 24C19.4993 23.6493 19.512 23.312 19.538 22.988C19.564 22.664 19.6013 22.3347 19.65 22H16.25C16.1667 22.3333 16.1043 22.6627 16.063 22.988C16.0217 23.3133 16.0007 23.6507 16 24C15.9993 24.3493 16.0203 24.687 16.063 25.013C16.1057 25.339 16.168 25.668 16.25 26ZM21.65 26H26.35C26.4 25.6667 26.4377 25.3377 26.463 25.013C26.4883 24.6883 26.5007 24.3507 26.5 24C26.4993 23.6493 26.4867 23.312 26.462 22.988C26.4373 22.664 26.4 22.3347 26.35 22H21.65C21.6 22.3333 21.5627 22.6627 21.538 22.988C21.5133 23.3133 21.5007 23.6507 21.5 24C21.4993 24.3493 21.512 24.687 21.538 25.013C21.564 25.339 21.6013 25.668 21.65 26ZM28.35 26H31.75C31.8333 25.6667 31.896 25.3377 31.938 25.013C31.98 24.6883 32.0007 24.3507 32 24C31.9993 23.6493 31.9787 23.312 31.938 22.988C31.8973 22.664 31.8347 22.3347 31.75 22H28.35C28.4 22.3333 28.4377 22.6627 28.463 22.988C28.4883 23.3133 28.5007 23.6507 28.5 24C28.4993 24.3493 28.4867 24.687 28.462 25.013C28.4373 25.339 28.4 25.668 28.35 26ZM27.95 20H30.9C30.4167 19.1667 29.8127 18.4417 29.088 17.825C28.3633 17.2083 27.534 16.75 26.6 16.45C26.9 17 27.1627 17.571 27.388 18.163C27.6133 18.755 27.8007 19.3673 27.95 20ZM22.1 20H25.9C25.7 19.2667 25.4417 18.575 25.125 17.925C24.8083 17.275 24.4333 16.65 24 16.05C23.5667 16.65 23.1917 17.275 22.875 17.925C22.5583 18.575 22.3 19.2667 22.1 20ZM17.1 20H20.05C20.2 19.3667 20.3877 18.754 20.613 18.162C20.8383 17.57 21.1007 16.9993 21.4 16.45C20.4667 16.75 19.6373 17.2083 18.912 17.825C18.1867 18.4417 17.5827 19.1667 17.1 20Z" fill="#6A8042"/>
            </svg>
          </div>
        </button>
        <button class="icon-button1 icon-button--ghost" type="button" aria-label="Close menu" @click="toggleMenu">
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="23.5" stroke="#285CAE" stroke-opacity="0.2"/>
            <path d="M22.7877 24L19.1512 20.3635L20.3634 19.1513L23.9999 22.7878L27.6365 19.1513L28.8487 20.3635L25.2121 24L28.8487 27.6365L27.6365 28.8487L23.9999 25.2122L20.3634 28.8487L19.1512 27.6365L22.7877 24Z" fill="#6A8042"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="overlay__content">
      <div class="overlay__section">
        <nav class="overlay__nav">
          <RouterLink
              v-for="(item, i) in [
                { to: '/OurProjects', label: 'Our Projects' },
                { to: '/', label: 'Bada Group' },
                { to: '/Construction', label: 'Bada Construction' },
                { to: '/Development', label: 'Bada Development' },
                { to: '/Glassco', label: 'Glassco' },
                { to: '/Contact', label: 'Contact' }
              ]"
              :key="i"
              :to="item.to"
              class="overlay__link"
              ref="linksRef"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

      </div>

      <div class="overlay__bottom">
        <div class="overlay__footer">
          <div class="overlay__follow">Follow us</div>
          <div class="overlay__socials">
            <button class="social" type="button" aria-label="Facebook" onclick="window.open('https://www.facebook.com/badagroup.ge/', '_blank')">
              <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M15.5583 24.9728C15.562 24.9357 15.5641 24.8983 15.5644 24.8605V15.8577H18.6417C19.135 15.8577 19.5789 15.5326 19.6511 15.0442C19.7479 14.3596 19.7451 13.6645 19.6428 12.9806C19.5717 12.5011 19.145 12.1861 18.6606 12.1861H15.5644C15.5644 9.41125 16.0261 9.00787 18.6283 8.95675C19.1278 8.9473 19.5756 8.61782 19.6483 8.12331C19.7706 7.29264 19.7217 6.56699 19.645 6.05636C19.5744 5.58463 19.1517 5.27737 18.675 5.28126C14.0756 5.32127 11.4561 5.86523 11.4561 12.1855H9.07333C8.61056 12.1855 8.19944 12.4761 8.12889 12.9334C8.05389 13.4268 8.00833 14.1419 8.13445 15.0114C8.20667 15.5137 8.65889 15.8577 9.16611 15.8577H11.4561V25C7.895 24.9767 5.34611 24.8361 3.68667 24.7011C1.86 24.5527 0.450556 23.1431 0.302222 21.3162C0.154444 19.4987 0 16.6139 0 12.5017C0 8.38945 0.154444 5.50462 0.302222 3.68716C0.45 1.86025 1.86 0.45006 3.68667 0.302262C5.50389 0.154465 8.38833 0 12.5 0C16.6117 0 19.4961 0.154465 21.3133 0.302262C23.14 0.450616 24.5494 1.86025 24.6978 3.68716C24.8456 5.50462 25 8.38945 25 12.5017C25 16.6139 24.8456 19.4987 24.6978 21.3162C24.5494 23.1431 23.14 24.5527 21.3133 24.7011C19.9856 24.8089 18.0883 24.92 15.5583 24.9728Z" fill="#6A8042"/>
              </svg>
            </button>
            <button class="social" type="button" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none" onclick="window.open('https://www.facebook.com/badagroup.ge/', '_blank')">
                <path d="M11.4541 16C11.4541 14.7945 11.933 13.6384 12.7854 12.7859C13.6379 11.9335 14.794 11.4546 15.9996 11.4546C17.2051 11.4546 18.3612 11.9335 19.2137 12.7859C20.0661 13.6384 20.545 14.7945 20.545 16C20.545 17.2056 20.0661 18.3617 19.2137 19.2142C18.3612 20.0666 17.2051 20.5455 15.9996 20.5455C14.794 20.5455 13.6379 20.0666 12.7854 19.2142C11.933 18.3617 11.4541 17.2056 11.4541 16Z" fill="#6A8042"/>
                <path d="M16.0568 3.5C18.133 3.5 19.7682 3.5 21.0795 3.61932C22.4182 3.73977 23.5295 3.99205 24.5227 4.56591C25.7319 5.26404 26.736 6.26813 27.4341 7.47727C28.008 8.47045 28.2602 9.58182 28.3807 10.9205C28.5 12.2318 28.5 13.867 28.5 15.9432V16.0568C28.5 18.133 28.5 19.7682 28.3807 21.0795C28.2602 22.4182 28.008 23.5295 27.4341 24.5227C26.736 25.7319 25.7319 26.736 24.5227 27.4341C23.5295 28.008 22.4182 28.2602 21.0795 28.3807C19.7682 28.5 18.133 28.5 16.0568 28.5H15.9432C13.867 28.5 12.2318 28.5 10.9205 28.3807C9.58182 28.2602 8.47045 28.008 7.47727 27.4341C6.26813 26.736 5.26404 25.7319 4.56591 24.5227C3.99205 23.5295 3.73977 22.4182 3.61932 21.0795C3.5 19.7682 3.5 18.133 3.5 16.0568V15.9432C3.5 13.867 3.5 12.2318 3.61932 10.9205C3.73977 9.58182 3.99205 8.47045 4.56591 7.47727C5.26404 6.26813 6.26813 5.26404 7.47727 4.56591C8.47045 3.99205 9.58182 3.73977 10.9205 3.61932C12.2318 3.5 13.867 3.5 15.9432 3.5H16.0568ZM23.1023 7.76136C22.8009 7.76136 22.5119 7.88109 22.2987 8.0942C22.0856 8.30731 21.9659 8.59634 21.9659 8.89773V8.90227C21.9659 9.20366 22.0856 9.49269 22.2987 9.7058C22.5119 9.91891 22.8009 10.0386 23.1023 10.0386H23.1068C23.4082 10.0386 23.6972 9.91891 23.9103 9.7058C24.1235 9.49269 24.2432 9.20366 24.2432 8.90227V8.89773C24.2432 8.59634 24.1235 8.30731 23.9103 8.0942C23.6972 7.88109 23.4082 7.76136 23.1068 7.76136H23.1023ZM16 9.18182C14.1917 9.18182 12.4575 9.90016 11.1788 11.1788C9.90016 12.4575 9.18182 14.1917 9.18182 16C9.18182 17.8083 9.90016 19.5425 11.1788 20.8212C12.4575 22.0998 14.1917 22.8182 16 22.8182C17.8083 22.8182 19.5425 22.0998 20.8212 20.8212C22.0998 19.5425 22.8182 17.8083 22.8182 16C22.8182 14.1917 22.0998 12.4575 20.8212 11.1788C19.5425 9.90016 17.8083 9.18182 16 9.18182Z" fill="#6A8042"/>
              </svg>
            </button>
            <button class="social" type="button" aria-label="Phone">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none" onclick="window.open('https://www.linkedin.com/company/bada-group?originalSubdomain=ge', '_blank')">
                <path d="M8.39907 3.5C5.70496 3.5 3.5 5.70491 3.5 8.39907V23.6017C3.5 26.2958 5.70491 28.5 8.39907 28.5H23.6017C26.2959 28.5 28.5 26.2959 28.5 23.6017V8.39907C28.5 5.70496 26.2959 3.5 23.6017 3.5H8.39907ZM9.63125 7.6255C10.923 7.6255 11.7187 8.47352 11.7433 9.58824C11.7433 10.6783 10.923 11.5502 9.60627 11.5502H9.58203C8.31485 11.5502 7.49582 10.6784 7.49582 9.58824C7.49582 8.47355 8.33964 7.6255 9.63123 7.6255H9.63125ZM20.7631 12.8355C23.2474 12.8355 25.1098 14.4593 25.1098 17.9487V24.4627H21.3343V18.3854C21.3343 16.8582 20.7879 15.8163 19.4216 15.8163C18.3785 15.8163 17.7568 16.5186 17.4838 17.197C17.3841 17.4397 17.3596 17.7787 17.3596 18.1182V24.4627H13.5841C13.5841 24.4627 13.6337 14.1679 13.5841 13.1019H17.3604V14.7107C17.8621 13.9367 18.7595 12.8355 20.7631 12.8355V12.8355ZM7.71852 13.1028H11.494V24.4628H7.71852V13.1028Z" fill="#6A8042"/>
              </svg>
            </button>
          </div>
        </div>
        <button class="cta" type="button" onclick="window.location.href='tel:+995 500 500 255'">GET IN TOUCH</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.header {

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 20px 28px;
  border-radius: 16px;
  background: #FFEACF;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.header__right {
  display: inline-flex;
  align-items: center;
  gap: 32px;
}

.header__right {
  display: inline-flex;
  align-items: center;
  gap: 16px;
}

.icon-button-2 {
  display: flex;
  padding: 17px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 100px;
  background: #E73D00;
  cursor: pointer;
  border: none;
  outline: none;
}

.text-buttons {
  color: #FFFAF3;
  font-family: "badafont2";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
  text-transform: uppercase;
  white-space: nowrap;
}

.text-buttons1 {
  display: none;
}

.contact {
  font-size: 16px;
  letter-spacing: 0.06em;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-style: normal;
  color: #1E3006;
}

.contact1 {
  font-size: 16px;
  top: 5px;
  position: relative;
  letter-spacing: 0.06em;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-style: normal;
  color: #ffffff;
}

.actions {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.icon-button-lang {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(241, 232, 220, 0);
  color: #fffaf3;
  cursor: pointer;
}
.icon-button-lang1 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border: none;
  border-radius: 50%;
  background: rgba(241, 232, 220, 0);
  color: #fffaf3;
  cursor: pointer;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(241, 232, 220, 0);
  color: #fffaf3;
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.icon-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

.icon-button:focus-visible {
  outline: 2px solid rgba(180, 160, 130, 0.7);
  outline-offset: 3px;
}

.icon-button1 {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(241, 232, 220, 0);
  color: #fffaf3;
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.icon-button1:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

.icon-button1:focus-visible {
  outline: 2px solid rgba(180, 160, 130, 0.7);
  outline-offset: 3px;
}

.icon-button__icon {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5px;
}

.icon-button--ghost {
  background: transparent;
  border: 1px solid rgba(230, 215, 198, 0.6);
}

.menu {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
}

.menu span {
  display: block;
  width: 20px;
  height: 2px;
  border-radius: 2px;
  background: #1E3006;
}

.overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 474px;
  max-width: 100%;
  display: flex;
  transform-origin: top right;
  will-change: clip-path, transform, opacity;
  flex-direction: column;
  padding: 28px 26px 36px;
  background: #FFFAF3;
  color: #5c6e3a;
  z-index: 20;
}

.overlay__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.contact--dark {
  color: #2f2f2f;
  text-align: left;
}

.overlay__actions {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.close {
  font-size: 20px;
  line-height: 1;
  color: #6b7b44;
}

.overlay__content {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 0 0;
  height: auto;
}

.overlay__title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: #2f2f2f;
}

.overlay__nav {
  position: relative;
  left: 60px;
  display: flex;
  flex-direction: column;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  gap: 16px;
}

.overlay__link {
  color: #6b7b44;
  will-change: transform, opacity;
  font-family: Badafont3;
  text-decoration: none;
  font-size: 32px;
  transition: color 150ms ease, transform 150ms ease;
}

.overlay__link:hover {
  color: #4f6130;
  transform: translateX(2px);
}

.overlay__footer {
  position: relative;
  top: 25px;
  left: 0px;
  display: flex;
  width: 336px;
  justify-content: space-between;
  align-items: center;
}

.overlay__follow {
  font-size: 12px;
  color: rgba(30, 48, 6, 0.60);
  font-family: "Helvetica Neue";
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

.overlay__socials {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.social {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #5c6e3a;
  font-size: 13px;
  cursor: pointer;
}

.cta {
  position: relative;
  top: 50px;
  display: flex;
  width: 336px;
  padding: 17px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 100px;
  border: none; /* ← добавлено */
  background: #1E3006;
  color: #FFFAF3;
  text-align: center;
  font-family: "badafont2";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
}

.overlay__bottom {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

@media (max-width: 1279px) { /* Mobile + Tablet */
  .header {
    display: flex;
    width: 100%;
    max-width: 343px; /* Allow shrinking on narrow screens, cap at 343px */
    margin: 0 auto; /* Center horizontally */
    padding: 12px 24px; /* Internal spacing */
    justify-content: space-between; /* Logo left, icons right */
    align-items: center; /* Vertically centered */
    gap: 12px;
    border-radius: 8px; /* Pill shape */
    backdrop-filter: blur(10px); /* Glass effect */
    box-sizing: border-box;
  }

  /* номер на планшете убираем (или оставляем? в макете мобильном нет, в планшете может быть?) */
  /* Оставляем скрытым для простоты, так как меню бургер */
  .contact {
    display: none;
  }

  .header__right {
    gap: 12px;
  }

  .logo {
    position: relative;
    top: 1px;
    left: -15px;
    display: inline-flex;
    align-items: center;
    gap: 14px;
  }

  .logo svg {
    display: flex;
    align-items: center;
    width: 114.858px;
    height: 22.882px;
    flex-shrink: 0;
  }

  .icon-button-2 {
    width: 100%;
    max-width: 180px;
    padding: 10px 14px;
    border-radius: 999px;
  }

  .text-buttons {
    display: none;

  }
  .text-buttons1 {
    display: block;
    color: #FFFAF3;
    font-family: "Helvetica Neue";
    font-size: 8px;
    font-style: normal;
    font-weight: 500;
    line-height: 7.292px; /* 91.146% */
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .icon-button,
  .icon-button-lang {
    width: 32px; /* Larger touch target */
    height: 32px;
  }

  .icon-button__icon { /* If there is such class inside slot, otherwise svg style */
    width: 24px;
    height: 24px;
  }

  /* SVG inside buttons override */
  .icon-button svg,
  .icon-button-lang svg {
    width: 32px;
    height: 32px;
  }

  .overlay {
    width: 100%;
    padding: 24px;
  }

  .overlay__link {
    font-size: 28px;
  }
}

@media (min-width: 744px) and (max-width: 1279px) { /* Tablet specific */
  .header {
    display: flex;
    width: 627px; /* Fixed width as requested */
    margin: 0 auto; /* Center horizontally */
    padding: 12px 24px; /* Internal spacing */
    justify-content: space-between; /* Logo left, icons right */
    align-items: center; /* Vertically centered */
    gap: 12px;
    border-radius: 8px; /* Pill shape */
    backdrop-filter: blur(10px); /* Glass effect */
  }
  .logo svg {
    width: 160px; /* Чуть крупнее лого для планшета */
  }
}
</style>
