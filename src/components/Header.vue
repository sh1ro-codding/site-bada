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
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 22C10.6333 22 9.34167 21.7373 8.125 21.212C6.90833 20.6867 5.846 19.97 4.938 19.062C4.03 18.154 3.31333 17.0917 2.788 15.875C2.26267 14.6583 2 13.3667 2 12C2 10.6167 2.26267 9.321 2.788 8.113C3.31333 6.905 4.03 5.84667 4.938 4.938C5.846 4.02933 6.90833 3.31267 8.125 2.788C9.34167 2.26333 10.6333 2.00067 12 2C13.3833 2 14.6793 2.26267 15.888 2.788C17.0967 3.31333 18.1547 4.03 19.062 4.938C19.9693 5.846 20.686 6.90433 21.212 8.113C21.738 9.32167 22.0007 10.6173 22 12C22 13.3667 21.7373 14.6583 21.212 15.875C20.6867 17.0917 19.97 18.1543 19.062 19.063C18.154 19.9717 17.0957 20.6883 15.887 21.213C14.6783 21.7377 13.3827 22 12 22ZM12 19.95C12.4333 19.35 12.8083 18.725 13.125 18.075C13.4417 17.425 13.7 16.7333 13.9 16H10.1C10.3 16.7333 10.5583 17.425 10.875 18.075C11.1917 18.725 11.5667 19.35 12 19.95ZM9.4 19.55C9.1 19 8.83767 18.429 8.613 17.837C8.38833 17.245 8.20067 16.6327 8.05 16H5.1C5.58333 16.8333 6.18767 17.5583 6.913 18.175C7.63833 18.7917 8.46733 19.25 9.4 19.55ZM14.6 19.55C15.5333 19.25 16.3627 18.7917 17.088 18.175C17.8133 17.5583 18.4173 16.8333 18.9 16H15.95C15.8 16.6333 15.6127 17.246 15.388 17.838C15.1633 18.43 14.9007 19.0007 14.6 19.55ZM4.25 14H7.65C7.6 13.6667 7.56267 13.3377 7.538 13.013C7.51333 12.6883 7.50067 12.3507 7.5 12C7.49933 11.6493 7.512 11.312 7.538 10.988C7.564 10.664 7.60133 10.3347 7.65 10H4.25C4.16667 10.3333 4.10433 10.6627 4.063 10.988C4.02167 11.3133 4.00067 11.6507 4 12C3.99933 12.3493 4.02033 12.687 4.063 13.013C4.10567 13.339 4.168 13.668 4.25 14ZM9.65 14H14.35C14.4 13.6667 14.4377 13.3377 14.463 13.013C14.4883 12.6883 14.5007 12.3507 14.5 12C14.4993 11.6493 14.4867 11.312 14.462 10.988C14.4373 10.664 14.4 10.3347 14.35 10H9.65C9.6 10.3333 9.56267 10.6627 9.538 10.988C9.51333 11.3133 9.50067 11.6507 9.5 12C9.49933 12.3493 9.512 12.687 9.538 13.013C9.564 13.339 9.60133 13.668 9.65 14ZM16.35 14H19.75C19.8333 13.6667 19.896 13.3377 19.938 13.013C19.98 12.6883 20.0007 12.3507 20 12C19.9993 11.6493 19.9787 11.312 19.938 10.988C19.8973 10.664 19.8347 10.3347 19.75 10H16.35C16.4 10.3333 16.4377 10.6627 16.463 10.988C16.4883 11.3133 16.5007 11.6507 16.5 12C16.4993 12.3493 16.4867 12.687 16.462 13.013C16.4373 13.339 16.4 13.668 16.35 14ZM15.95 8H18.9C18.4167 7.16667 17.8127 6.44167 17.088 5.825C16.3633 5.20833 15.534 4.75 14.6 4.45C14.9 5 15.1627 5.571 15.388 6.163C15.6133 6.755 15.8007 7.36733 15.95 8ZM10.1 8H13.9C13.7 7.26667 13.4417 6.575 13.125 5.925C12.8083 5.275 12.4333 4.65 12 4.05C11.5667 4.65 11.1917 5.275 10.875 5.925C10.5583 6.575 10.3 7.26667 10.1 8ZM5.1 8H8.05C8.2 7.36667 8.38767 6.754 8.613 6.162C8.83833 5.57 9.10067 4.99933 9.4 4.45C8.46667 4.75 7.63733 5.20833 6.912 5.825C6.18667 6.44167 5.58267 7.16667 5.1 8Z" fill="#FFFAF3"/>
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
        <button class="icon-button icon-button--ghost" type="button" aria-label="Close menu" @click="toggleMenu">
          <span class="close">×</span>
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

      <div class="overlay__footer">
        <div class="overlay__follow">Follow us</div>
        <div class="overlay__socials">
          <button class="social" type="button" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
              <path d="M15.5583 24.9728C15.562 24.9357 15.5641 24.8983 15.5644 24.8605V15.8577H18.6417C19.135 15.8577 19.5789 15.5326 19.6511 15.0442C19.7479 14.3596 19.7451 13.6645 19.6428 12.9806C19.5717 12.5011 19.145 12.1861 18.6606 12.1861H15.5644C15.5644 9.41125 16.0261 9.00787 18.6283 8.95675C19.1278 8.9473 19.5756 8.61782 19.6483 8.12331C19.7706 7.29264 19.7217 6.56699 19.645 6.05636C19.5744 5.58463 19.1517 5.27737 18.675 5.28126C14.0756 5.32127 11.4561 5.86523 11.4561 12.1855H9.07333C8.61056 12.1855 8.19944 12.4761 8.12889 12.9334C8.05389 13.4268 8.00833 14.1419 8.13445 15.0114C8.20667 15.5137 8.65889 15.8577 9.16611 15.8577H11.4561V25C7.895 24.9767 5.34611 24.8361 3.68667 24.7011C1.86 24.5527 0.450556 23.1431 0.302222 21.3162C0.154444 19.4987 0 16.6139 0 12.5017C0 8.38945 0.154444 5.50462 0.302222 3.68716C0.45 1.86025 1.86 0.45006 3.68667 0.302262C5.50389 0.154465 8.38833 0 12.5 0C16.6117 0 19.4961 0.154465 21.3133 0.302262C23.14 0.450616 24.5494 1.86025 24.6978 3.68716C24.8456 5.50462 25 8.38945 25 12.5017C25 16.6139 24.8456 19.4987 24.6978 21.3162C24.5494 23.1431 23.14 24.5527 21.3133 24.7011C19.9856 24.8089 18.0883 24.92 15.5583 24.9728Z" fill="#6A8042"/>
            </svg>
          </button>
          <button class="social" type="button" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M11.4541 16C11.4541 14.7945 11.933 13.6384 12.7854 12.7859C13.6379 11.9335 14.794 11.4546 15.9996 11.4546C17.2051 11.4546 18.3612 11.9335 19.2137 12.7859C20.0661 13.6384 20.545 14.7945 20.545 16C20.545 17.2056 20.0661 18.3617 19.2137 19.2142C18.3612 20.0666 17.2051 20.5455 15.9996 20.5455C14.794 20.5455 13.6379 20.0666 12.7854 19.2142C11.933 18.3617 11.4541 17.2056 11.4541 16Z" fill="#6A8042"/>
              <path d="M16.0568 3.5C18.133 3.5 19.7682 3.5 21.0795 3.61932C22.4182 3.73977 23.5295 3.99205 24.5227 4.56591C25.7319 5.26404 26.736 6.26813 27.4341 7.47727C28.008 8.47045 28.2602 9.58182 28.3807 10.9205C28.5 12.2318 28.5 13.867 28.5 15.9432V16.0568C28.5 18.133 28.5 19.7682 28.3807 21.0795C28.2602 22.4182 28.008 23.5295 27.4341 24.5227C26.736 25.7319 25.7319 26.736 24.5227 27.4341C23.5295 28.008 22.4182 28.2602 21.0795 28.3807C19.7682 28.5 18.133 28.5 16.0568 28.5H15.9432C13.867 28.5 12.2318 28.5 10.9205 28.3807C9.58182 28.2602 8.47045 28.008 7.47727 27.4341C6.26813 26.736 5.26404 25.7319 4.56591 24.5227C3.99205 23.5295 3.73977 22.4182 3.61932 21.0795C3.5 19.7682 3.5 18.133 3.5 16.0568V15.9432C3.5 13.867 3.5 12.2318 3.61932 10.9205C3.73977 9.58182 3.99205 8.47045 4.56591 7.47727C5.26404 6.26813 6.26813 5.26404 7.47727 4.56591C8.47045 3.99205 9.58182 3.73977 10.9205 3.61932C12.2318 3.5 13.867 3.5 15.9432 3.5H16.0568ZM23.1023 7.76136C22.8009 7.76136 22.5119 7.88109 22.2987 8.0942C22.0856 8.30731 21.9659 8.59634 21.9659 8.89773V8.90227C21.9659 9.20366 22.0856 9.49269 22.2987 9.7058C22.5119 9.91891 22.8009 10.0386 23.1023 10.0386H23.1068C23.4082 10.0386 23.6972 9.91891 23.9103 9.7058C24.1235 9.49269 24.2432 9.20366 24.2432 8.90227V8.89773C24.2432 8.59634 24.1235 8.30731 23.9103 8.0942C23.6972 7.88109 23.4082 7.76136 23.1068 7.76136H23.1023ZM16 9.18182C14.1917 9.18182 12.4575 9.90016 11.1788 11.1788C9.90016 12.4575 9.18182 14.1917 9.18182 16C9.18182 17.8083 9.90016 19.5425 11.1788 20.8212C12.4575 22.0998 14.1917 22.8182 16 22.8182C17.8083 22.8182 19.5425 22.0998 20.8212 20.8212C22.0998 19.5425 22.8182 17.8083 22.8182 16C22.8182 14.1917 22.0998 12.4575 20.8212 11.1788C19.5425 9.90016 17.8083 9.18182 16 9.18182Z" fill="#6A8042"/>
            </svg>
          </button>
          <button class="social" type="button" aria-label="Phone">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M8.39907 3.5C5.70496 3.5 3.5 5.70491 3.5 8.39907V23.6017C3.5 26.2958 5.70491 28.5 8.39907 28.5H23.6017C26.2959 28.5 28.5 26.2959 28.5 23.6017V8.39907C28.5 5.70496 26.2959 3.5 23.6017 3.5H8.39907ZM9.63125 7.6255C10.923 7.6255 11.7187 8.47352 11.7433 9.58824C11.7433 10.6783 10.923 11.5502 9.60627 11.5502H9.58203C8.31485 11.5502 7.49582 10.6784 7.49582 9.58824C7.49582 8.47355 8.33964 7.6255 9.63123 7.6255H9.63125ZM20.7631 12.8355C23.2474 12.8355 25.1098 14.4593 25.1098 17.9487V24.4627H21.3343V18.3854C21.3343 16.8582 20.7879 15.8163 19.4216 15.8163C18.3785 15.8163 17.7568 16.5186 17.4838 17.197C17.3841 17.4397 17.3596 17.7787 17.3596 18.1182V24.4627H13.5841C13.5841 24.4627 13.6337 14.1679 13.5841 13.1019H17.3604V14.7107C17.8621 13.9367 18.7595 12.8355 20.7631 12.8355V12.8355ZM7.71852 13.1028H11.494V24.4628H7.71852V13.1028Z" fill="#6A8042"/>
            </svg>
          </button>
        </div>
      </div>
      <button class="cta" type="button">GET IN TOUCH</button>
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
  width: 464px;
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
  gap: 48px;
  padding: 48px 0 0;
  height: 100%;
}

.overlay__title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: #2f2f2f;
}

.overlay__nav {
  display: flex;
  left: 89px;
  position: absolute;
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
  margin-top: auto;
  display: flex;
  left: 34px;
  position: relative;
  row-gap: 8px;
  justify-items: center;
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
  left: 240px;
  position: absolute;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  display: inline-flex;
  align-items: center;
  gap: 14px;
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
  //font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  //padding: 17px 24px;
  //border: none;
  //border-radius: 100px;
  //background: #1f2f0f;
  //color: #f7f7f2;
  //font-weight: 600;
  //font-size: 12px;
  //letter-spacing: 0.06em;
  //cursor: pointer;
  left: 64px;
  position: relative;
  display: flex;
  width: 336px;
  padding: 17px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 100px;
  background: #1E3006;
  color: #FFFAF3;
  text-align: center;
  font-family: "badafont2";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
}

@media (max-width: 768px) {
  .header {
    width: 768px;
    padding: 16px 20px;
    gap: 12px;
  }

  /* номер на планшете убираем */
  .contact {
    display: none;
  }

  .header__right {
    gap: 12px;
  }

  .logo svg {
    width: 180px;
    height: auto;
  }

  .icon-button,
  .icon-button-lang {
    width: 44px;
    height: 44px;
  }

  .overlay {
    width: 520px;
    padding: 24px;
  }

  .overlay__link {
    font-size: 28px;
  }
}
</style>
