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
      <svg width="241" height="48" viewBox="0 0 241 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M112.554 25.8063V26.3007C112.554 31.7967 109.554 34.6671 103.804 34.6671H70.1943V5.87195H98.5431C104.298 5.87195 107.298 8.74235 107.298 14.2383V14.7327C107.298 16.4127 106.847 17.6031 105.777 18.5055C110.212 18.9135 112.554 20.9631 112.554 25.8063ZM76.2327 17.4399H98.5431C100.473 17.4399 101.255 16.4943 101.255 14.7327V14.2383C101.255 12.4335 100.53 11.7039 98.6007 11.7039H76.2903L76.2327 17.4399ZM106.516 25.8063C106.516 24.0015 105.738 23.0607 103.804 23.0607H76.2327V29.0079H103.804C105.734 29.0079 106.516 28.1055 106.516 26.3007V25.8063Z" fill="#FFFAF3"/>
        <path d="M154.189 20.0172V34.6668H126.666C115.909 34.6668 115.953 20.6268 126.666 20.6268H148.381V20.382C148.381 18.5916 146.994 17.2908 145.276 17.2908L118.588 17.3388V11.9196H145.645C150.306 11.9196 154.189 15.2556 154.189 20.0172ZM148.381 25.998H126.46C124.045 25.998 124.089 29.2572 126.46 29.2572H148.381V25.998Z" fill="#FFFAF3"/>
        <path d="M240.943 20.0172V34.6668H213.42C202.663 34.6668 202.707 20.6268 213.42 20.6268H235.135V20.382C235.135 18.5916 233.748 17.2908 232.03 17.2908L205.342 17.3388V11.9196H232.399C237.06 11.9196 240.943 15.2556 240.943 20.0172ZM235.131 25.998H213.209C210.795 25.998 210.838 29.2572 213.209 29.2572H235.131V25.998Z" fill="#FFFAF3"/>
        <path d="M199.305 5.87695V34.6674H168.811C164.083 34.6674 160.219 31.2498 160.219 26.4785V19.6866C160.3 14.9922 164.02 11.9106 168.667 11.9106H193.43L193.468 5.88175H199.305V5.87695ZM193.43 17.0898H169.18C167.452 17.0898 166.056 18.4098 166.056 20.2194V26.061C166.056 27.8706 167.452 29.1906 169.18 29.1906H193.43V17.0898Z" fill="#FFFAF3"/>
        <path d="M105.546 38.0661C105.157 37.7829 104.591 37.6773 103.895 37.6773H102.032V43.7061H102.935V41.3157H103.895C104.595 41.3157 105.162 41.2149 105.551 40.9269C105.944 40.6341 106.141 40.1685 106.141 39.4917C106.141 38.8149 105.944 38.3541 105.546 38.0661ZM104.97 40.2357C104.787 40.3797 104.485 40.4469 103.991 40.4469H102.935V38.5461H103.967C104.451 38.5461 104.763 38.6085 104.951 38.7525C105.133 38.8869 105.224 39.1125 105.224 39.4917C105.224 39.8757 105.138 40.1013 104.965 40.2405L104.97 40.2357Z" fill="#FFFAF3"/>
        <path d="M98.0967 41.5461C98.0967 42.0069 98.0151 42.3141 97.8231 42.5061C97.6311 42.6981 97.3095 42.8037 96.7767 42.8037C96.2055 42.8037 95.8839 42.7077 95.7063 42.5253C95.5239 42.3381 95.4567 42.0357 95.4567 41.5461V37.6773H94.5303V41.7381C94.5303 42.1413 94.5831 42.6357 94.8999 43.0341C95.2215 43.4325 95.7927 43.7109 96.7767 43.7109C97.7607 43.7109 98.3319 43.4373 98.6487 43.0341C98.9655 42.6357 99.0135 42.1413 99.0135 41.7381V37.6773H98.0967V41.5461Z" fill="#FFFAF3"/>
        <path d="M90.8923 38.5749C90.4507 38.0181 89.7643 37.6773 88.7899 37.6773C87.8155 37.6773 87.1291 38.0181 86.6875 38.5749C86.2507 39.1269 86.0635 39.8757 86.0635 40.6869C86.0635 41.4981 86.2507 42.2469 86.6875 42.7989C87.1291 43.3557 87.8155 43.6917 88.7899 43.6917C89.7643 43.6917 90.4507 43.3509 90.8923 42.7989C91.3291 42.2469 91.5163 41.4981 91.5163 40.6869C91.5163 39.8757 91.3291 39.1269 90.8923 38.5749ZM90.1867 42.2277C89.9035 42.6021 89.4571 42.8325 88.7899 42.8325C88.1179 42.8325 87.6763 42.6165 87.3931 42.2517C87.1099 41.8821 86.9803 41.3445 86.9803 40.6821C86.9803 40.0197 87.1099 39.4821 87.3931 39.1125C87.6763 38.7477 88.1179 38.5269 88.7899 38.5269C89.4619 38.5269 89.9083 38.7477 90.1915 39.1125C90.4747 39.4821 90.5995 40.0245 90.5995 40.6821C90.5995 41.3109 90.4747 41.8485 90.1867 42.2277Z" fill="#FFFAF3"/>
        <path d="M82.957 43.5516C82.8706 43.4124 82.7506 43.086 82.6834 42.798L82.4962 41.9964C82.4002 41.5836 82.2226 41.2236 81.973 40.9548C82.2082 40.8396 82.3954 40.6764 82.5298 40.4508C82.6834 40.1868 82.7602 39.8508 82.7602 39.4332C82.7602 38.7612 82.5634 38.31 82.165 38.0316C81.7762 37.758 81.2146 37.6716 80.5138 37.6716H78.6514V43.7004H79.5538V41.2044H80.5138C80.7106 41.2044 80.941 41.2572 81.1426 41.3916C81.3442 41.526 81.517 41.7468 81.5938 42.0924L81.7762 42.9084L81.8146 43.0764C81.853 43.2396 81.9538 43.542 82.021 43.6476L82.0498 43.6908H83.0434L82.957 43.542V43.5516ZM81.5938 40.1532C81.4114 40.2828 81.1042 40.3404 80.6146 40.3404H79.5586V38.5452H80.5906C81.0754 38.5452 81.3874 38.598 81.5794 38.7276C81.757 38.8476 81.853 39.054 81.853 39.438C81.853 39.822 81.7666 40.0332 81.5986 40.158L81.5938 40.1532Z" fill="#FFFAF3"/>
        <path d="M75.6327 40.254H72.7863V41.1132H74.7159C74.7015 41.622 74.5911 42.0444 74.3319 42.342C74.0631 42.654 73.6215 42.846 72.9207 42.846C72.2199 42.846 71.7879 42.6204 71.5095 42.2508C71.2263 41.8764 71.1063 41.3388 71.1063 40.6908C71.1063 40.0428 71.2263 39.5052 71.5095 39.126C71.7879 38.7564 72.2343 38.526 72.9207 38.526C73.4295 38.526 73.8039 38.6316 74.0727 38.79C74.3367 38.9484 74.5047 39.1692 74.5959 39.414L74.6199 39.4764H75.5799L75.5415 39.3516C75.4647 39.102 75.3063 38.6844 74.9127 38.3244C74.5191 37.9644 73.8999 37.6716 72.9207 37.6716C71.9415 37.6716 71.2599 38.0124 70.8183 38.5692C70.3815 39.1212 70.1943 39.8748 70.1943 40.686C70.1943 41.4972 70.3815 42.2508 70.8183 42.8028C71.2599 43.3596 71.9463 43.7004 72.9207 43.7004C73.8951 43.7004 74.5767 43.4076 75.0183 42.9132C75.4599 42.4236 75.6423 41.7468 75.6423 41.0124C75.6423 40.71 75.6423 40.5708 75.6375 40.3404V40.2492L75.6327 40.254Z" fill="#FFFAF3"/>
        <path d="M53.9185 19.1764C55.5361 17.8036 56.2225 16.0036 56.2225 13.45V12.7012C56.2225 4.35877 51.6769 0.000366211 42.9601 0.000366211H21.5713L42.4081 21.346H53.4289V43.5748C60.5089 42.7876 64.1905 38.5108 64.1905 31.0084V30.2596C64.1905 22.9156 60.6433 19.8004 53.9185 19.1764Z" fill="#FFFAF3"/>
        <path d="M0 0V21.2304L21.336 0H0Z" fill="#FFFAF3"/>
        <path d="M0 21.4664V43.7048H21.4512V21.3464L0 21.4664Z" fill="#FFFAF3"/>
      </svg>
    </div>

    <div class="header__right">
      <div class="contact">+995 500 500 255</div>

      <div class="actions">
        <button
            class="icon-button-lang"
            type="button"
            @click="toggleLanguage"
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="24" fill="#FFFAF3" fill-opacity="0.2"/>
            <path d="M24 34C22.6333 34 21.3417 33.7373 20.125 33.212C18.9083 32.6867 17.846 31.97 16.938 31.062C16.03 30.154 15.3133 29.0917 14.788 27.875C14.2627 26.6583 14 25.3667 14 24C14 22.6167 14.2627 21.321 14.788 20.113C15.3133 18.905 16.03 17.8467 16.938 16.938C17.846 16.0293 18.9083 15.3127 20.125 14.788C21.3417 14.2633 22.6333 14.0007 24 14C25.3833 14 26.6793 14.2627 27.888 14.788C29.0967 15.3133 30.1547 16.03 31.062 16.938C31.9693 17.846 32.686 18.9043 33.212 20.113C33.738 21.3217 34.0007 22.6173 34 24C34 25.3667 33.7373 26.6583 33.212 27.875C32.6867 29.0917 31.97 30.1543 31.062 31.063C30.154 31.9717 29.0957 32.6883 27.887 33.213C26.6783 33.7377 25.3827 34 24 34ZM24 31.95C24.4333 31.35 24.8083 30.725 25.125 30.075C25.4417 29.425 25.7 28.7333 25.9 28H22.1C22.3 28.7333 22.5583 29.425 22.875 30.075C23.1917 30.725 23.5667 31.35 24 31.95ZM21.4 31.55C21.1 31 20.8377 30.429 20.613 29.837C20.3883 29.245 20.2007 28.6327 20.05 28H17.1C17.5833 28.8333 18.1877 29.5583 18.913 30.175C19.6383 30.7917 20.4673 31.25 21.4 31.55ZM26.6 31.55C27.5333 31.25 28.3627 30.7917 29.088 30.175C29.8133 29.5583 30.4173 28.8333 30.9 28H27.95C27.8 28.6333 27.6127 29.246 27.388 29.838C27.1633 30.43 26.9007 31.0007 26.6 31.55ZM16.25 26H19.65C19.6 25.6667 19.5627 25.3377 19.538 25.013C19.5133 24.6883 19.5007 24.3507 19.5 24C19.4993 23.6493 19.512 23.312 19.538 22.988C19.564 22.664 19.6013 22.3347 19.65 22H16.25C16.1667 22.3333 16.1043 22.6627 16.063 22.988C16.0217 23.3133 16.0007 23.6507 16 24C15.9993 24.3493 16.0203 24.687 16.063 25.013C16.1057 25.339 16.168 25.668 16.25 26ZM21.65 26H26.35C26.4 25.6667 26.4377 25.3377 26.463 25.013C26.4883 24.6883 26.5007 24.3507 26.5 24C26.4993 23.6493 26.4867 23.312 26.462 22.988C26.4373 22.664 26.4 22.3347 26.35 22H21.65C21.6 22.3333 21.5627 22.6627 21.538 22.988C21.5133 23.3133 21.5007 23.6507 21.5 24C21.4993 24.3493 21.512 24.687 21.538 25.013C21.564 25.339 21.6013 25.668 21.65 26ZM28.35 26H31.75C31.8333 25.6667 31.896 25.3377 31.938 25.013C31.98 24.6883 32.0007 24.3507 32 24C31.9993 23.6493 31.9787 23.312 31.938 22.988C31.8973 22.664 31.8347 22.3347 31.75 22H28.35C28.4 22.3333 28.4377 22.6627 28.463 22.988C28.4883 23.3133 28.5007 23.6507 28.5 24C28.4993 24.3493 28.4867 24.687 28.462 25.013C28.4373 25.339 28.4 25.668 28.35 26ZM27.95 20H30.9C30.4167 19.1667 29.8127 18.4417 29.088 17.825C28.3633 17.2083 27.534 16.75 26.6 16.45C26.9 17 27.1627 17.571 27.388 18.163C27.6133 18.755 27.8007 19.3673 27.95 20ZM22.1 20H25.9C25.7 19.2667 25.4417 18.575 25.125 17.925C24.8083 17.275 24.4333 16.65 24 16.05C23.5667 16.65 23.1917 17.275 22.875 17.925C22.5583 18.575 22.3 19.2667 22.1 20ZM17.1 20H20.05C20.2 19.3667 20.3877 18.754 20.613 18.162C20.8383 17.57 21.1007 16.9993 21.4 16.45C20.4667 16.75 19.6373 17.2083 18.912 17.825C18.1867 18.4417 17.5827 19.1667 17.1 20Z" fill="#FFFAF3"/>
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
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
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
  background: rgba(255, 250, 243, 0.12);;
  color: #f3eadf;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.header__right {
  display: inline-flex;
  align-items: center;
  gap: 16px;
}

.contact {
  font-size: 16px;
  letter-spacing: 0.06em;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-style: normal;
  color: #ffffff;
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
  background: currentColor;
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
    width: 343px; /* Fixed width as requested */
    margin: 0 auto; /* Center horizontally */
    padding: 12px 24px; /* Internal spacing */
    justify-content: space-between; /* Logo left, icons right */
    align-items: center; /* Vertically centered */
    gap: 12px;
    border-radius: 8px; /* Pill shape */
    backdrop-filter: blur(10px); /* Glass effect */
  }

  /* номер на планшете убираем (или оставляем? в макете мобильном нет, в планшете может быть?) */
  /* Оставляем скрытым для простоты, так как меню бургер */
  .contact {
    display: none;
  }

  .header__right {
    gap: 12px;
  }

  .logo svg {
    /* width: 114.858px; */
    height: 24px; /* Scale by height or width */
    width: auto;
    flex-shrink: 0;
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

  .icon-button-lang1 {
    width: 64px;
    height: 64px;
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
