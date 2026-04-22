<script setup>
import Header from "@/components/Header_Development.vue";

import { useI18n } from 'vue-i18n'
import { toMtavruli } from '@/composables/useMtavruli'
const { t, locale } = useI18n()

const toggleLanguage = () => {
  locale.value = locale.value === 'en' ? 'ge' : 'en'
  localStorage.setItem('lang', locale.value)
}

import { ref, computed, onMounted, onUnmounted, nextTick } from "vue"

const reviews = [
  {
    avatar: new URL("../assets/images/devel_avatar1.webp", import.meta.url).href,
    text1: "devel.threeblock.reviews.items.first.text1",
    text2: "devel.threeblock.reviews.items.first.text2",
    author: "devel.threeblock.reviews.items.first.author",
    role: "devel.threeblock.reviews.items.first.role",
  },
  {
    avatar: new URL("../assets/images/devel_avatar2.webp", import.meta.url).href,
    text1: "devel.threeblock.reviews.items.second.text",
    text2: "devel.threeblock.reviews.items.second.text2",
    author: "devel.threeblock.reviews.items.second.author",
    role: "devel.threeblock.reviews.items.second.role",
  },
  {
    avatar: new URL("../assets/images/devel_avatar3.webp", import.meta.url).href,
    text1: "devel.threeblock.reviews.items.third.text",
    text2: "devel.threeblock.reviews.items.third.text2",
    author: "devel.threeblock.reviews.items.third.author",
    role: "devel.threeblock.reviews.items.third.role",
  }
]

const total = reviews.length
const index = ref(0)

const cards = ref([
  reviews[0],
  reviews[1],
  reviews[2],
])

const stage = ref("idle")
const trackRef = ref(null)

const isMobile = ref(false)
const isTablet = ref(false)

const updateLayout = () => {
  const w = window.innerWidth
  isMobile.value = w < 744
  isTablet.value = w >= 744 && w < 1280
}

const SHIFT = computed(() => {
  if (isMobile.value) return 359
  if (isTablet.value) return 720
  return 832
})
const DURATION = 900
const INTERVAL = 6000

const activeNum = computed(() => index.value + 1)
const nextNum = computed(() => ((index.value + 1) % total) + 1)

const run = async () => {
  if (stage.value === "anim") return
  stage.value = "anim"

  const track = trackRef.value
  if (track) track.style.transform = `translateX(-${SHIFT.value}px)`

  setTimeout(async () => {
    index.value = (index.value + 1) % total

    const nextIndex = (index.value + 1) % total
    const upcomingIndex = (index.value + 2) % total

    cards.value = [
      reviews[index.value],
      reviews[nextIndex],
      reviews[upcomingIndex],
    ]

    await nextTick()

    if (track) track.style.transform = "translateX(0)"
    stage.value = "idle"
  }, DURATION)
}

let J
onMounted(() => {
  updateLayout()
  window.addEventListener('resize', updateLayout)
  J = setInterval(run, INTERVAL)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateLayout)
  clearInterval(J)
})

const projectsCarousel_dataList = [
  {
    image: new URL("../assets/images/Atrium.webp", import.meta.url).href,
    title: "project_details.atrium.title",
    slug: "atrium"
  },
  {
    image: new URL("../assets/images/bmsproj1.webp", import.meta.url).href,
    title: "project_details.bms.title",
    slug: "business-center-bms"
  },
  {
    image: new URL("../assets/images/Bolnisi1.webp", import.meta.url).href,
    title: "project_details.bolnisi_museum.title",
    slug: "bolnisi-museum"
  },
]

const projectsCarousel_totalCount = projectsCarousel_dataList.length
const projectsCarousel_visualIndex = ref(1)

const projectsCarousel_trackEl = ref(null)
const projectsCarousel_isRunning = ref(false)

const PROJECTS_CARD_WIDTH = computed(() => {
  if (isMobile.value) return 343
  if (isTablet.value) return 696
  return 866
})
const PROJECTS_GAP = computed(() => {
  if (isMobile.value) return 16
  if (isTablet.value) return 24
  return 32
})
const PROJECTS_SHIFT = computed(() => PROJECTS_CARD_WIDTH.value + PROJECTS_GAP.value)

const PROJECTS_DURATION = 900
const PROJECTS_INTERVAL = 6000

const activeProject = computed(() => {
  const track = projectsCarousel_trackEl.value
  if (!track || !track.firstElementChild) return null

  const index = Array.from(track.children)
      .indexOf(track.firstElementChild)

  return projectsCarousel_dataList[index] || null
})

const projectsCarousel_slideNext = () => {
  if (projectsCarousel_isRunning.value) return
  const track = projectsCarousel_trackEl.value
  if (!track) return

  projectsCarousel_isRunning.value = true

track.style.transform = `translateX(-${PROJECTS_SHIFT.value}px)`

  setTimeout(() => {
    track.style.transition = "none"

track.appendChild(track.firstElementChild)

    track.style.transform = "translateX(0)"

requestAnimationFrame(() => {
      projectsCarousel_visualIndex.value =
          projectsCarousel_visualIndex.value %
          projectsCarousel_totalCount + 1

      track.style.transition =
          "transform 0.9s cubic-bezier(0.4,0,0.2,1)"

      projectsCarousel_isRunning.value = false
    })
  }, PROJECTS_DURATION)
}

let projectsCarousel_timerId

onMounted(() => {
  projectsCarousel_timerId =
      setInterval(projectsCarousel_slideNext, PROJECTS_INTERVAL)
})

onUnmounted(() => {
  clearInterval(projectsCarousel_timerId)
})

</script>

<template>
  <div class="contentpage-one">
    <div class="div-1">
      <Header />
      <section class="hero" :class="`lang-${locale}`">
        <div class="title-font">
          {{ locale === 'ge' ? toMtavruli($t('devel.oneblock.hero.line1')) : $t('devel.oneblock.hero.line1') }}
        </div>

        <div class="title3-font">
          {{ locale === 'ge' ? toMtavruli($t('devel.oneblock.hero.line3')) : $t('devel.oneblock.hero.line3') }}
        </div>
      </section>
      <div class="content-image">
        <div class="contentim">
          <div class="image-card" @click="$router.push(`/${$route.params.lang || 'en'}/projects/dirsi`)">
            <img class="images" src="..\assets\images\image-devel1.webp" />
          </div>
          <div class="text-one">{{ $t("devel.oneblock.features.manufacturing") }}</div>
        </div>
        <div class="contentim">
          <div class="image-card" @click="$router.push(`/${$route.params.lang || 'en'}/projects/bada-gldani`)">
            <img class="images" src="..\assets\images\image-devel2.webp" />
          </div>
          <div class="text-image1">{{ $t("devel.oneblock.features.architecture") }}</div>
        </div>
        <div class="contentim">
          <div class="image-card" @click="$router.push(`/${$route.params.lang || 'en'}/projects/bolnisi-museum`)">
            <img class="images" src="..\assets\images\image-devel3.webp" />
          </div>
          <div class="text-image2">{{ $t("devel.oneblock.features.municipal") }}</div>
        </div>
      </div>

      <button class="icon-button1" onclick="window.location.href='tel:+995 500 500 255'">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_1_16)">
            <path d="M14 10.9467V13.304C14.0001 13.4728 13.9361 13.6353 13.8211 13.7588C13.706 13.8823 13.5484 13.9575 13.38 13.9693C13.0887 13.9893 12.8507 14 12.6667 14C6.77533 14 2 9.22467 2 3.33333C2 3.14933 2.01 2.91133 2.03067 2.62C2.04248 2.45163 2.11772 2.29401 2.2412 2.17894C2.36468 2.06387 2.52722 1.99992 2.696 2H5.05333C5.13603 1.99992 5.2158 2.03057 5.27715 2.08601C5.33851 2.14145 5.37706 2.21772 5.38533 2.3C5.40067 2.45333 5.41467 2.57533 5.428 2.668C5.56049 3.59262 5.832 4.49189 6.23333 5.33533C6.29667 5.46867 6.25533 5.628 6.13533 5.71333L4.69667 6.74133C5.5763 8.79097 7.2097 10.4244 9.25933 11.304L10.286 9.868C10.328 9.80933 10.3892 9.76725 10.459 9.7491C10.5288 9.73095 10.6028 9.73787 10.668 9.76867C11.5113 10.1692 12.4104 10.4401 13.3347 10.572C13.4273 10.5853 13.5493 10.6 13.7013 10.6147C13.7835 10.6231 13.8596 10.6617 13.9149 10.7231C13.9702 10.7844 14.0008 10.8641 14.0007 10.9467H14Z" fill="white"/>
          </g>
          <defs>
            <clipPath id="clip0_1_16">
              <rect width="16" height="16" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      </button>
      <div class="hero-bottom">
        <div class="text-two">{{ $t("devel.oneblock.intro.description") }}</div>
        <RouterLink :to="`/${$route.params.lang || 'en'}/OurProjects`"  class="buttoncta">
          <div class="text-three">{{ $t("home.intro.cta") }}</div>
        </RouterLink>
      </div>
    </div>
    <div class="gradient-line"></div>
  </div>
  <div class="contentpage-two">
    <div class="images-frames">
      <svg width="1519" height="485" viewBox="0 0 1519 485" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.1">
          <path d="M1019.52 690.839V26.1608" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M427.667 692.293V208.802" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M444.135 692.292V192.33" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M452.853 189.908L1019.52 680.666" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M444.135 204.442L1005.48 690.839" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1036.48 690.839V26.1608" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1602.66 189.908L1036.48 680.666" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1611.38 204.442L1050.04 690.839" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M6.78027 710.702L440.744 193.299L431.542 178.766L1027.76 6.78241V23.7385L440.744 193.299" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2049.22 710.702L1615.26 193.299L1624.46 178.766L1027.76 6.78241V23.7385L1615.26 193.299" stroke="#1E3006" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766L1027.76 6.78241L431.542 178.766Z" stroke="#1E3006" stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>
    <div class="text-about" :class="{ 'lang-ge': locale === 'ge' }">
      <span class="about-part1">
        {{ locale === 'ge' ? toMtavruli($t('devel.twoblock.about.title.part1')) : $t('devel.twoblock.about.title.part1') }}
      </span> <span class="about-part2">
        {{ locale === 'ge' ? toMtavruli($t('devel.twoblock.about.title.part2')) : $t('devel.twoblock.about.title.part2') }}
      </span>
    </div>
    <div class="text-ab">
      {{ $t("devel.twoblock.about.description1") }}
    </div>
    <div class="text-ab1">
      {{ $t("devel.twoblock.about.description2") }}
    </div>
    <div class="text-ab2">
      {{ $t("devel.twoblock.about.description3") }}
    </div>
  </div>
  <div class="contentpage-three">
    <img class="forest-bg" src="../assets/images/devel_photo.png" />
    <div class="reviews-clients" :class="{ 'lang-ge': locale === 'ge' }">
      <div class="images-frames">
        <svg viewBox="0 0 1279 677" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.1">
            <path d="M1019.52 690.839V26.1609" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M427.667 692.293V208.802" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M444.135 692.293V192.331" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M452.853 189.908L1019.52 680.666" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M444.135 204.442L1005.48 690.839" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1036.48 690.839V26.1609" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1602.66 189.908L1036.48 680.666" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1611.38 204.442L1050.04 690.839" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.78027 710.702L440.744 193.299L431.542 178.766L1027.76 6.78247V23.7386L440.744 193.299" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2049.22 710.702L1615.26 193.299L1624.46 178.766L1027.76 6.78247V23.7386L1615.26 193.299" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766L1027.76 6.78247L431.542 178.766Z" stroke="#FFFAF3" stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>
      <div class="reviews" :lang="locale">{{ locale === 'ge' ? toMtavruli($t('devel.threeblock.reviews.label')) : $t('devel.threeblock.reviews.label') }}</div>
      <div class="clients" :lang="locale">
        {{ locale === 'ge' ? toMtavruli($t('devel.threeblock.reviews.title')) : $t('devel.threeblock.reviews.title') }}
      </div>

      <div class="reviews-carousel">
        <div
            ref="trackRef"
            class="reviews-track"
            :class="{ anim: stage === 'anim' }"
        >
          <div class="review-card review-active">
            <img class="review-avatar left-avatar" :src="cards[0].avatar" alt="" />

            <div class="review-text left-text">
              <div class="review-p">{{ $t(cards[0].text1) }}</div>
              <div v-if="cards[0].text2" class="review-p mt">
                {{ $t(cards[0].text2) }}
              </div>
            </div>

            <div class="review-counter left-counter">
              {{ activeNum }} <span>/ {{ total }}</span>
            </div>

            <div class="review-author left-author">
              <div class="author-name">{{ $t(cards[0].author) }}</div>
              <div class="author-role">{{ $t(cards[0].role) }}</div>
            </div>
          </div>

          <div class="review-card review-next">
            <img class="review-avatar right-avatar" :src="cards[1].avatar" alt="" />

            <div class="review-text right-text">
              <div class="review-p">
                {{ $t(cards[1].text1) }}
              </div>
            </div>

            <div class="review-counter right-counter">
              {{ nextNum }} <span>/ {{ total }}</span>
            </div>

            <div class="review-author right-author">
              <div class="author-name">{{ $t(cards[1].author) }}</div>
              <div class="author-role">{{ $t(cards[1].role) }}</div>
            </div>
          </div>

          <div class="review-card review-upcoming" aria-hidden="true">
            <img class="review-avatar right-avatar" :src="cards[2].avatar" alt="" />
            <div class="review-text right-text">
              <div class="review-p">
                {{ $t(cards[2].text1) }}
              </div>
            </div>
            <div class="review-counter right-counter">
              {{ ((index + 2) % total) + 1 }} <span>/ {{ total }}</span>
            </div>
            <div class="review-author right-author">
              <div class="author-name">{{ $t(cards[2].author) }}</div>
              <div class="author-role">{{ $t(cards[2].role) }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="gradient-line-1"></div>
    </div>
  </div>
  <div class="contentpage-four">

    <div class="projects-our" :lang="locale">
      {{ locale === 'ge' ? toMtavruli($t('projects.title')) : $t('projects.title') }}
    </div>

    <div class="numbers-pages">
      {{ projectsCarousel_visualIndex }}
      <span class="paint-num-pages">
        / {{ projectsCarousel_totalCount }}
      </span>
    </div>

    <div class="content-image-projects">
      <div
          ref="projectsCarousel_trackEl"
          class="projects-track"
      >
        <div
            v-for="(project, i) in projectsCarousel_dataList"
            :key="i"
            class="content-imagess"
        >
          <img
              class="image-4"
              :src="project.image"
              alt=""
          />

          <div class="text-four">
            {{ $t('projects.items.' + project.slug) }}
          </div>

          <router-link
              :to="`/${$route.params.lang || 'en'}/projects/${project.slug}`"
              class="button-reads"
          >
            <div class="text-reads">
              {{ $t("devel.fourthblock.projects.readMore") }}
            </div>
          </router-link>
        </div>
      </div>
    </div>

  </div>
  <div class="contentpage-five">
    <div class="text-bada">
      BADA DEVELOP
    </div>
    <div class="text-fivespages">
      {{ $t("devel.fifthblock.company.subtitle") }}
    </div>
    <div class="container-pagesfive">
      <div class="group-one">
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 32 32"
             fill="none"
             class="group-one-icon">
          <circle cx="16" cy="16" r="16" fill="#EE7A13"/>
          <path
              d="M8.33363 12.9882L5.58947 10.2441L4.41113 11.4224L8.33363 15.3449L16.4228 7.25573L15.2445 6.07739L8.33363 12.9882Z"
              fill="#FFFAF3"
              transform="translate(6 6)"
          />
        </svg>
        <div class="group-one-text">
          {{ $t("devel.fifthblock.company.points.experience") }}
        </div>
      </div>
      <div class="group-two">
        <svg xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             viewBox="0 0 32 32"
             fill="none"
             class="group-one-icon">
          <circle cx="16" cy="16" r="16" fill="#EE7A13"/>
          <path
              d="M8.33363 12.9882L5.58947 10.2441L4.41113 11.4224L8.33363 15.3449L16.4228 7.25573L15.2445 6.07739L8.33363 12.9882Z"
              fill="#FFFAF3"
              transform="translate(6 6)"
          />
        </svg>
        <div class="group-two-text">
          {{ $t("devel.fifthblock.company.points.team") }}
        </div>
      </div>
      <div class="group-three">
        <svg xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             viewBox="0 0 32 32"
             fill="none"
             class="group-one-icon">
          <circle cx="16" cy="16" r="16" fill="#EE7A13"/>
          <path
              d="M8.33363 12.9882L5.58947 10.2441L4.41113 11.4224L8.33363 15.3449L16.4228 7.25573L15.2445 6.07739L8.33363 12.9882Z"
              fill="#FFFAF3"
              transform="translate(6 6)"
          />
        </svg>
        <div class="group-three-text">
          {{ $t("devel.fifthblock.company.points.projects") }}
        </div>
      </div>
      <div class="group-four">
        <svg xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             viewBox="0 0 32 32"
             fill="none"
             class="group-one-icon">
          <circle cx="16" cy="16" r="16" fill="#EE7A13"/>
          <path
              d="M8.33363 12.9882L5.58947 10.2441L4.41113 11.4224L8.33363 15.3449L16.4228 7.25573L15.2445 6.07739L8.33363 12.9882Z"
              fill="#FFFAF3"
              transform="translate(6 6)"
          />
        </svg>
        <div class="group-four-text">
          {{ $t("devel.fifthblock.company.points.quality") }}
        </div>
      </div>
    </div>
  </div>
  <div class="contentpage-six">
    <div class="images-frames">
      <svg width="1279" height="677" viewBox="0 0 1279 677" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.1">
          <path d="M1019.52 690.839V26.1609" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M427.667 692.293V208.802" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M444.135 692.293V192.331" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M452.853 189.908L1019.52 680.666" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M444.135 204.442L1005.48 690.839" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1036.48 690.839V26.1609" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1602.66 189.908L1036.48 680.666" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1611.38 204.442L1050.04 690.839" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M6.78027 710.702L440.744 193.299L431.542 178.766L1027.76 6.78247V23.7386L440.744 193.299" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2049.22 710.702L1615.26 193.299L1624.46 178.766L1027.76 6.78247V23.7386L1615.26 193.299" stroke="#FFFAF3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M431.542 178.766L6.78027 684.541V710.218C515.816 707.311 1540.18 707.311 2049.22 710.218V684.541L1624.46 178.766L1027.76 6.78247L431.542 178.766Z" stroke="#FFFAF3" stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>

    <div class="text-sixpages" :lang="locale">
      {{ locale === 'ge' ? toMtavruli($t('devel.sixblock.partners.label')) : $t('devel.sixblock.partners.label') }}
    </div>
    <div class="text2-sixpages" :lang="locale">
      {{ locale === 'ge' ? toMtavruli($t('devel.sixblock.partners.title')) : $t('devel.sixblock.partners.title') }}
    </div>
    <div class="text3-sixpages" :lang="locale">
      {{ $t("devel.sixblock.partners.description") }}
    </div>
    <div class="partners">
      <div class="partner-card">
        <img src="../assets/images/stone.jpg" alt="Stone" />
      </div>
      <div class="partner-card" style="background: #1A1A1A">
        <img src="../assets/images/atrium.jpg" alt="Atrium" />
      </div>
      <div class="partner-card" style="background: #F5C800">
        <img src="../assets/images/mbg.jpg" alt="MBG" />
      </div>
      <div class="partner-card" style="background: #FFFFFF">
        <img src="../assets/images/rehau.jpg" alt="Rehau" />
      </div>
      <div class="partner-card" style="background: #FFFFFF">
        <img src="../assets/images/zrobim.jpg" alt="Zrobim" />
      </div>
    </div>
    <div class="gradient-line-2"></div>
  </div>
  <div class="contentpage-seven">
    <iframe
        class="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.34548834183!2d44.78035141538584!3d41.7253517027574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40447394f380a9e7%3A0xc3798d96e7413a43!2sBada%20Construction!5e0!3m2!1sen!2sge!4v1702800000000!5m2!1sen!2sge"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
    </iframe>

    <div class="map-card left">
      <div class="map-card-content">
        <strong>Our Office</strong><br>
        <span style="color: #6A8042">Georgia, Tbilisi, G.Saakadze Str N2</span><br><br>
        <span class="map-card-content1">+995 500 500 255 • Monday/Friday 10:00 - 19:00</span>
      </div>
      <img class="svg-seven" src="..\assets\images\footer_png.png" />
    </div>

    <div class="map-card center">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 20 16" fill="none" class="svg-icon3">
        <path d="M18 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM17.6 4.25L11.06 8.34C10.41 8.75 9.59 8.75 8.94 8.34L2.4 4.25C2.29973 4.19371 2.21192 4.11766 2.14189 4.02645C2.07186 3.93525 2.02106 3.83078 1.99258 3.71937C1.96409 3.60796 1.9585 3.49194 1.97616 3.37831C1.99381 3.26468 2.03434 3.15581 2.09528 3.0583C2.15623 2.96079 2.23632 2.87666 2.33073 2.811C2.42513 2.74533 2.53187 2.69951 2.6445 2.6763C2.75712 2.65309 2.87328 2.65297 2.98595 2.67595C3.09863 2.69893 3.20546 2.74453 3.3 2.81L10 7L16.7 2.81C16.7945 2.74453 16.9014 2.69893 17.014 2.67595C17.1267 2.65297 17.2429 2.65309 17.3555 2.6763C17.4681 2.69951 17.5749 2.74533 17.6693 2.811C17.7637 2.87666 17.8438 2.96079 17.9047 3.0583C17.9657 3.15581 18.0062 3.26468 18.0238 3.37831C18.0415 3.49194 18.0359 3.60796 18.0074 3.71937C17.9789 3.83078 17.9281 3.93525 17.8581 4.02645C17.7881 4.11766 17.7003 4.19371 17.6 4.25Z" fill="#1E3006"/>
      </svg>
      <div class="map-card-text">
        info@badagroup.ge
      </div>
    </div>

    <div class="map-card right" type="button" onclick="window.location.href='tel:+995 500 500 255'">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" class="svg-icon4">
        <path d="M18 13.42V16.956C18.0001 17.2092 17.9042 17.453 17.7316 17.6382C17.559 17.8234 17.3226 17.9363 17.07 17.954C16.633 17.984 16.276 18 16 18C7.163 18 0 10.837 0 2C0 1.724 0.015 1.367 0.046 0.93C0.0637224 0.677444 0.176581 0.441011 0.361804 0.268409C0.547026 0.0958068 0.790823 -0.000114433 1.044 2.56579e-07H4.58C4.70404 -0.000125334 4.8237 0.045859 4.91573 0.12902C5.00776 0.212182 5.0656 0.326583 5.078 0.45C5.101 0.68 5.122 0.863 5.142 1.002C5.34073 2.38892 5.748 3.73783 6.35 5.003C6.445 5.203 6.383 5.442 6.203 5.57L4.045 7.112C5.36445 10.1865 7.81455 12.6365 10.889 13.956L12.429 11.802C12.4919 11.714 12.5838 11.6509 12.6885 11.6237C12.7932 11.5964 12.9042 11.6068 13.002 11.653C14.267 12.2539 15.6156 12.6601 17.002 12.858C17.141 12.878 17.324 12.9 17.552 12.922C17.6752 12.9346 17.7894 12.9926 17.8724 13.0846C17.9553 13.1766 18.0012 13.2961 18.001 13.42H18Z" fill="#FFFAF3"/>
      </svg>
      <div class="map-card-righttext">
        Get<br><span style="color: rgba(255, 250, 243, 0.48); font-feature-settings: 'salt' on;">in touch</span>
      </div>
    </div>
  </div>
</template>

<style scoped>

.contentpage-one {
  width: 1440px;
  height: 841px;
  border-radius: 0px 0px 24px 24px;
  background-color: #6A8042;
}

.div-1 {
  padding: 24px 24px 0px 24px;
}

.hero {
  width: 1400px;
  height: 292px;
  margin-top: 50px;
  position: relative;
  margin-left: 32px;
}

.title-font {
  position: absolute;
  color: #FFFAF3;
  font-family: "badafont2";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  text-transform: uppercase;
}

.title3-font {
  top: 40px;
  position: absolute;
  color: #FFFAF3;
  font-family: "badafont1";
  font-size: 90px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.hero.lang-ge .title-font,
.hero.lang-ge .text-sixpages,
.hero.lang-ge .title3-font {
  line-height: 1.1;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
  text-transform: none;
  letter-spacing: 0.02em;
}

.hero.lang-ge .title-font {
  max-width: 950px;
}

.hero.lang-ge .title3-font {
  font-size: 80px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.content-image {
  margin-left: 32px;
  gap: 8px;
  z-index: 2;
  justify-content: flex-start;
  align-items: center;
  position: relative;
  display: inline-flex;
}

.contentim {
  position: relative;
}

.contentim3 {
  position: relative;
}

.image-card {
  width: 335px;
  height: 225px;
  border-radius: 27.038px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.image-card:hover {
  transform: scale(1.06);
}

.image-card:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

.image-card .images {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 27.038px;
  display: block;
}

.text-one {
  color: #F1F6FF;
  top: 240px;
  width: 338px;
  position: absolute;
  font-family: "badafont2";
  font-size: 19.764px;
  font-style: normal;
  font-weight: 400;
  line-height: 21.741px;
}

.text-image1 {
  color: #F1F6FF;
  top: 240px;
  width: 338px;
  position: absolute;
  font-family: "badafont2";
  font-size: 19.764px;
  font-style: normal;
  font-weight: 400;
  line-height: 21.741px;
}

.text-image2 {
  color: #F1F6FF;
  top: 240px;
  width: 350px;
  position: absolute;
  font-family: "badafont2";
  font-size: 19.764px;
  font-style: normal;
  font-weight: 400;
  line-height: 21.741px;
}

.content-two {
  position: absolute;
  top: 500px;
  left: 40px;
}

.icon-button1 {
  top: 457px;
  left: 1350px;
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: #EE7A13;
  color: #7c705f;
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.content-three,
.hero-bottom {
  left: 1100px;
  top: 520px;
  position: absolute;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-end;
  gap: 38px;
  display: inline-flex;
}

.text-two {
  width: 300px;
  text-align: right;
  color: white;
  font-size: 18px;
  font-family: Badafont2;
  font-weight: 400;
  line-height: 22px;
  word-wrap: break-word;
}

.content-four {

}

.buttoncta {
  padding: 20px;
  background: #FFFAF3;
  border-radius: 100px;
  justify-content: center;
  align-items: center;
  gap: 12px;
  display: flex;
  border: none;
  outline: none;
  cursor: pointer;
  position: relative;
  z-index: 5;
  transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}

.buttoncta:hover {
  transform: scale(1.05);
  background: #C04A0E;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.buttoncta:hover .text-three {
  color: #FFFFFF;
}

.text-three {
  color: #1E3006;
  font-family: "Badafont1";
  font-size: 21px;
  font-style: normal;
  font-weight: 700;
  line-height: 21px;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.buttoncta:active {
  transform: scale(0.97);
  transition: transform 0.1s ease;
}

.gradient-line {
  top: -20px;
  position: relative;
  border-radius: 0 0 24px 24px;
  width: 1440px;
  height: 130px;
  background: linear-gradient(180deg, rgba(30, 48, 6, 0) 0%, #6A8042 100%);
}

.contentpage-two {
  width: 100%;
  height: 598px;
  position: relative;
  overflow: hidden;
}

.images-frames {
  width: 1274px;
  height: 672px;
  top: 112px;
  left: 190px;
  position: absolute;
}

.text-about-2 {
  color: #E73D00;
}

.text-about {
  position: relative;
  top: 108px;
  left: 32px;
  display: inline-flex;
  gap: 16px;
  font-family: Badafont1;
  font-size: 80px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
}

.text-about .about-part1 {
  color: #1E3006;
}

.text-about .about-part2 {
  color: #EE7A13;
}

.text-about.lang-en .about-part1 { color: #1E3006; }
.text-about.lang-en .about-part2 { color: #EE7A13; }

.text-about.lang-ge .about-part1 { color: #EE7A13; font-size: 70px; }
.text-about.lang-ge .about-part2 { color: #1E3006; font-size: 70px; }

.text-ab {
  left: 32px;
  top: 268px;
  position: absolute;
  width: 568.746px;
  flex-shrink: 0;
  color: #1E3006;
  font-family: "Badafont2";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.text-ab1 {
  left: 720px;
  top: 268px;
  position: absolute;
  width: 568.746px;
  flex-shrink: 0;
  color: #1E3006;
  font-family: "Badafont2";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.text-ab2 {
  left: 720px;
  top: 430px;
  position: absolute;
  width: 568.746px;
  flex-shrink: 0;
  color: #1E3006;
  font-family: "Badafont2";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.contentpage-three {
  width: 1440px;
  height: 1440px;
  left: 0px;
  position: relative;
  overflow: hidden;
}

.reviews-clients {
  width: 1440px;
  height: 790px;
  left: 0px;
  top: 650px;
  border-radius: 32px;
  position: relative;
  background: #6A8042;
  overflow: hidden;
}

.reviews {
  color: #FFFAF3;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 11px;
  font-family: badafont2;
  line-height: 22px;
  top: 48px;
  left: 32px;
  position: absolute;
  word-wrap: break-word;
}

.reviews:lang(ge) {
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.clients:lang(ge) {
  font-size: 70px;
}

.clients {
  width: 100%;
  color: #FFFAF3;
  font-size: 80px;
  font-family: "Badafont1";
  font-weight: 500;
  line-height: 90px;
  top: 100px;
  left: 32px;
  position: absolute;
  word-wrap: break-word;
}

.reviews-carousel {
  position: absolute;
  top: 256px;
  left: 32px;
  width: 1376px;
  overflow: hidden;
}

.reviews-track {
  display: flex;
  gap: 32px;
  transform: translateX(0);
  will-change: transform;
}

.reviews-track.anim {
  transition: transform 0.9s cubic-bezier(0.4,0,0.2,1);
}

.review-card {
  position: relative;
  width: 800px;
  height: 402px;
  border-radius: 24px;
  background: rgba(255, 250, 243, 0.10);
  backdrop-filter: blur(20px);
  flex-shrink: 0;
  overflow: hidden;
  transform-origin: center;
}

.review-active {
  transform: scale(1);
  opacity: 1;
}

.review-next {
  transform: scale(0.92);
  opacity: 0.85;
}

.review-upcoming {
  transform: scale(0.92);
  opacity: 0.85;
}

.reviews-track.anim .review-active {
  transform: scale(0.92);
  opacity: 0.7;
  transition: transform 0.9s cubic-bezier(0.4,0,0.2,1), opacity 0.9s ease;
}

.reviews-track.anim .review-next {
  transform: scale(1);
  opacity: 1;
  transition: transform 0.9s cubic-bezier(0.4,0,0.2,1), opacity 0.9s ease;
}

.review-avatar {
  width: 96px;
  height: 96px;
  border-radius: 9999px;
  position: absolute;
  top: 32px;
}

.left-avatar { left: 32px; }
.right-avatar { left: 32px; }

.review-text {
  position: absolute;
  top: 32px;
  color: #FFFAF3;
  font-family: badafont2;
  font-size: 18px;
  line-height: 22px;
}

.left-text {
  left: 238px;
  width: 530px;
}

.right-text {
  left: 238px;
  width: 530px;
}

.review-p { margin: 0; }
.review-p.mt { margin-top: 5px; }

.review-counter {
  position: absolute;
  left: 32px;
  bottom: 28px;
  color: #FFFAF3;
  font-family: badafont2;
  font-size: 18px;
}

.review-counter span {
  color: rgba(255,250,243,0.60);
}

.review-author {
  position: absolute;
  left: 238px;
  bottom: 28px;
  font-family: badafont2;
  font-size: 18px;
  line-height: 22px;
}

.author-name { color: #FFFAF3; }
.author-role { color: rgba(255,250,243,0.60); }

.gradient-line-1 {
  width: 1440px;
  height: 130px;
  position: absolute;
  border-radius: 0 0 24px 24px;
  top: 670px;
  background: linear-gradient(180deg, rgba(30, 48, 6, 0) 0%, #6A8042 100%);
}

.contentpage-four {
  width: 1440px;
  height: 832px;
  position: relative;
  overflow: hidden;
}

.projects-our {
  position: absolute;
  top: 90px;
  left: 32px;
  color: #6A8042;
  font-family: "badafont1";
  font-size: 80px;
  line-height: 80px;
}

.projects-our:lang(ge) {
  font-size: 70px;
  line-height: 1.1;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
  text-transform: none;
  letter-spacing: 0.02em;
}

.numbers-pages {
  position: absolute;
  top: 90px;
  left: 1256px;
  color: #6A8042;
  font-family: "badafont2";
  font-size: 78px;
}

.paint-num-pages {
  color: rgba(106, 128, 66, 0.2);
}

.content-image-projects {
  position: absolute;
  height: 620px;
  top: 240px;
  left: 32px;
  width: 1400px;
  overflow-x: hidden;
  overflow-y: visible;
}

.projects-track {
  display: flex;
  gap: 32px;
  transform: translateX(0);
  transition: transform 0.9s cubic-bezier(0.4,0,0.2,1);
  will-change: transform;
}

.content-imagess {
  position: relative;
  width: 866px;
  flex-shrink: 0;
}

.image-4 {
  width: 866px;
  height: 487px;
  border-radius: 24px;
  object-fit: cover;
  display: block;
}

.text-four {
  position: absolute;
  top: 520px;
  left: 0;
  font-family: "badafont3";
  font-size: 24px;
  line-height: 24px;
  color: #1E3006;
}

.button-reads {
  position: absolute;
  top: 510px;
  right: 24px;
  padding: 18px 24px 16px;
  background: #1E3006;
  border-radius: 150px;
  border: none;
  cursor: pointer;
}

.text-reads {
  color: #FFFAF3;
  font-family: "badafont3";
  font-size: 14px;
  line-height: 14px;
  white-space: nowrap;
}

.contentpage-five {
  width: 1440px;
  height: 832px;
  position: relative;
  overflow: hidden;
}

.text-bada {
  top: 48px;
  position: absolute;
  width: 1900px;
  color: rgba(38, 48, 6, 0.25);
  font-family: "Badafont1";
  font-size: 216px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.text-fivespages {
  top: 495px;
  left: 32px;
  position: absolute;
  width: 250px;
  color: rgba(30, 48, 6, 0.60);
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.group-one {
  position: absolute;
  top: 331px;
  left: 706px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 332px;
}

.group-one-icon {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.group-one-text {
  width: 250px;
  color: #1E3006;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.group-two {
  position: absolute;
  top: 331px;
  left: 1088px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 332px;
}

.group-two-text {
  width: 250px;
  color: #1E3006;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
}

.group-three {
  position: absolute;
  top: 517px;
  left: 706px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 332px;
}

.group-three-text {
  width: 250px;
  color: #1E3006;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.group-four {
  position: absolute;
  top: 517px;
  left: 1088px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 332px;
}

.group-four-text {
  width: 250px;
  color: #1E3006;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.contentpage-six {
  width: 1440px;
  height: 810px;
  position: relative;
  border-radius: 24px;
  background: #6A8042;
  overflow: hidden;
}

.text-sixpages {
  position: absolute;
  top: 48px;
  left: 32px;
  color: #FFF;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.text2-sixpages {
  position: absolute;
  top: 110px;
  left: 32px;
  color: #FFF;
  font-family: "badafont1";
  font-size: 80px;
  font-style: normal;
  font-weight: 500;
  line-height: 80%;
}

.text2-sixpages:lang(ge) {
  font-size: 70px;
}

.text3-sixpages {
  position: absolute;
  top: 200px;
  left: 32px;
  max-width: 560px;
  color: rgba(255,250,243,0.6);
  font-family: "badafont2";
  font-size: 18px;
}

.partners {
  position: relative;
  top: 430px;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
}

.partner-card {
  width: 260px;
  height: 260px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94),
  box-shadow 0.4s ease;
}

.partner-card:hover {
  transform: scale(1.07);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

.partner-card:active {
  transform: scale(0.97);
  transition: transform 0.1s ease;
}

.partner-card img {
  width: 260px;
  height: 260px;
  object-fit: contain;
  border-radius: 16px;
}

.gradient-line-2 {
  width: 1440px;
  height: 130px;
  position: absolute;
  border-radius: 0 0 24px 24px;
  top: 680px;
  background: linear-gradient(180deg, rgba(30, 48, 6, 0) 0%, #6A8042 100%);
}

.contentpage-seven {
  position: relative;
  width: 100%;
  height: 450px;
  overflow: hidden;
  z-index: 2;
}

.map {
  width: 100%;
  height: 100%;
  border: 0;
}

.map-card {
  position: absolute;
  background: #FFFAF3;
  border-radius: 12px;
  padding: 16px 20px;
  font-size: 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

.map-card-content {
  color: #1E3006;
  font-family: "badafont2";
  top: 24px;
  left: 144px;
  position: absolute;
}

.map-card.left {
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  bottom: 24px;
  left: 32px;
  width: 670px;
  height: 128px;
}

.map-card-content1 {
  color: #1E3006;
  font-family: "badafont1";
}

.map-card.center {
  width: 329px;
  height: 128px;
  border-radius: 16px;
  left: 726px;
  bottom: 24px;
  background: #FFFAF3;
}

.svg-icon3 {
  width: 20px;
  height: 16px;
  position: relative;
  top: 13px;
  left: 12px;
}

.map-card-text {
  position: absolute;
  font-family: "badafont2";
  font-size: 18px;
  color: #1E3006;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  top: 84px;
  left: 26px;
}

.map-card.right {
  font-family: "badafont4";
  width: 329px;
  height: 128px;
  bottom: 24px;
  right: 32px;
  background: #6A8042;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.svg-icon4 {
  position: relative;
  top: 10px;
  left: 12px;
}

.map-card-righttext {
  position: absolute;
  font-family: "badafont4";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  top: 66px;
  left: 26px;
}

.forest-bg {
  width: 1440px;
  height: 849px;
  position: absolute;
}

@media (max-width: 767px) {

.contentpage-one,
  .contentpage-two,
  .contentpage-three,
  .contentpage-four,
  .contentpage-five,
  .contentpage-six{
    width: 100%;
    max-width: 100%;

  }

.contentpage-one{
    border-radius: 0 0 12px 12px;
    height: 490px;
  }

  .div-1{ padding: 16px; }

  .hero{
    width: 300px;
    height: auto;
    margin: 20px 0 0;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .title-font,
  .title2-font,
  .title3-font {
    position: static;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    width: 100%;
    text-align: left;
    margin: 8px;
  }

.title-font {
    font-size: 12px;
  }

.title3-font {
    font-size: 28px;
  }

.hero.lang-ge .title-font {
    max-width: 950px;
  }

  .hero.lang-ge .title3-font {
    font-size: 22px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
  }

  .hero.lang-ge .title2-font {

  }

.icon-button1 {
    position: absolute;
    top: 90px;
    right: 16px;
    left: auto;
    margin-top: 0;
    z-index: 10;
    width: 35px;
    height: 35px;
    background: #EE7A13;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

.icon-button1 svg {
    width: 8.75px;
    height: 8.75px;
  }

.content-image {
    position: relative;
    margin-top: 30px;
    margin-left: 1px;
    display: flex;
    align-items: center;
    gap: 4px;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    width: 100%;
  }

  .content-image::-webkit-scrollbar {
    display: none;
  }

  .image-card:hover {
    transform: none !important;
  }

  .image-card:active {
    transform: none !important;
    transition: none !important;
  }

.contentim {
    display: flex;
    width: 165px;
    height: 170px;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }

  .image-card {
    width: 165px;
    height: 110px;
    border-radius: 14px !important;
    overflow: hidden;
    position: relative;
    transition: none !important;
    cursor: pointer;
  }

  .image-card .images {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 14px;
    display: block;
  }

  .text-one,
  .text-image1,
  .text-image2 {
    position: static;
    margin-top: 0;
    width: 100%;
    font-size: 10px;
    line-height: 1.3;
    color: #FFF;
    white-space: normal;
  }

.contentpage-one {
    position: relative;
  }

  .content-two{ margin-left: 0; }

.hero-bottom {
    position: static;
    width: 344px;
    height: auto;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    margin-top: 18px;
    gap: 38px;
  }

.text-two {
    position: static;
    top: auto;
    width: 179.801px;
    text-align: left;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 11px;
  }

.content-four {
    padding: 10px 16px;
    width: 125px;
    height: 30px;
    background: #FFFAF3;
    border-radius: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    white-space: nowrap;
    min-width: 140px;
  }
  .text-three {
    width: 100%;
    color: #1E3006;
    font-size: 10px;
    font-style: normal;
    font-weight: 700;
    line-height: 8.839px;
    text-transform: uppercase;
  }

  .buttoncta {
    width: 170px;
    height: 30px;
    padding: 10px 16px;
    background: #FFFAF3;
    text-align: center;
    justify-content: center;
    align-items: center;
    gap: 4px;
  }

  .icon-button1 {
    display: flex;
  }

.gradient-line{
    position: absolute;
    top: 423px;
    border-radius: 0 0 12px 12px;
    width: 375px;
    height: 67.167px;
  }

.contentpage-two {
    height: auto;
    min-height: 250px;
    padding: 28px 16px;
  }

  .contentpage-two.lang-ge {
    min-height: 300px;
  }

  .images-frames{
    width: 698.571px;
    height: 240.595px;
    top: 20px;
    left: 32px;
    position: absolute;
  }

  .text-about{
    position: static;
    left: auto;
    top: auto;
    font-size: 22px;
    line-height: 40px;
    letter-spacing: -0.56px;
    gap: 10px;
  }

  .text-about.lang-ge {
    position: static;
    left: auto;
    top: auto;
    font-size: 22px;
    font-style: normal;
    font-weight: 500;
    line-height: 30px;
    letter-spacing: -0.44px;
    gap: 1px;
    flex-direction: column;
  }

  .text-about.lang-en .about-part1 { color: #1E3006; }
  .text-about.lang-en .about-part2 { color: #EE7A13; }

  .text-about.lang-ge .about-part1 { color: #EE7A13; font-size: 22px; }
  .text-about.lang-ge .about-part2 { color: #1E3006; font-size: 22px; }

  .text-ab,
  .text-ab1,
  .text-ab2{
    position: static;
    left: auto;
    top: auto;
    width: 100%;
    margin-top: 15px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }

.contentpage-three{
    width: 375px;
    height: auto;
    min-height: 630px;
  }

  .contentpage-three.lang-ge {
    height: 690px;
  }

  .forest-bg {
    width: 491.385px;
    height: 290.604px;
    flex-shrink: 0;
  }

  .reviews-clients{
    position: relative;
    height: auto;
    min-height: 630px;
    top: 226px;
    width: 375px;
    border-radius: 12px;
  }

  .reviews-clients.lang-ge {
    min-height: 690px;
  }

  .reviews:lang(ge){
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 11px;
  }

  .reviews{
    position: relative;
    font-size: 10px;
    top: 24px;
    left: 16px;
  }

  .clients {
    position: relative;
    width: 100%;
    top: 40px;
    left: 16px;
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
  }

  .clients:lang(ge) {
    font-size: 22px;
  }

  .reviews-carousel{
    position: relative;
    top: 64px;
    left: 16px;
    width: 343px;
    height: 380px;
    overflow: visible;
  }

  .reviews-track{ gap: 16px; }

      .review-card{
    width: 343px;
    height: auto;
    min-height: 200px;
    padding-bottom: 16px;
    border-radius: 16px;
    position: relative;
  }

      .review-avatar{
    position: absolute;
    width: 49.6px;
    height: 49.6px;
    top: 24px;
    left: 24px;
  }

      .review-text{
    position: relative;
    width: 220px;
    top: auto;
    margin-top: 24px;
    left: 96px;
    padding-bottom: 64px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%;
  }

      .review-counter{
    position: absolute;
    left: 26px;
    top: auto;
    bottom: 24px;
    font-size: 10px;
    color: #FFFAF3;
  }

      .review-author{
    position: absolute;
    left: 96px;
    top: auto;
    bottom: 24px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .gradient-line-1{
    width: 375px;
    height: 67.167px;
    position: absolute;
    top: 400px;
    border-radius: 0 0 12px 12px;
    background: linear-gradient(180deg, rgba(106, 128, 66, 0.00) 0%, #4B641E 100%);
  }

.contentpage-four{
    width: 100%;
    height: 370px;
  }

  .projects-our{
    position: absolute;
    top: 28px;
    left: 16px;
    font-size: 24px;
    line-height: 40px;
  }

  .projects-our:lang(ge) {
    top: 38px;
    font-size: 22px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
  }

  .numbers-pages{
    position: absolute;
    top: 30px;
    left: 290px;
    font-size: 36px;
  }

  .content-image-projects{
    position: absolute;
    width: 100%;
    height: auto;
    top: 100px;
    left: 16px;
    overflow: hidden;
  }

  .projects-track{
    width: 343px;
    height: 500px;
    gap: 12px;
  }

  .content-imagess{ width: 343px; }

  .image-4{
    width: 343px;
    height: 220px;
    border-radius: 18px;
  }

  .text-four{
    position: absolute;
    top: 235px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }

  .button-reads{
    position: absolute;
    top: 230px;
    right: 1px;
    display: inline-flex;
    padding: 8px;
    justify-content: center;
    align-items: center;
    gap: 5px;
  }

  .text-reads {
    width: 60.45px;
    text-align: center;
    font-size: 7.233px;
    font-style: normal;
    font-weight: 500;
    line-height: 7.233px;
  }

  .contentpage-five {
    width: 375px;
    height: 550px;
  }

  .text-bada {
    font-size: 160px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    white-space: nowrap;
    left: -20px;
    opacity: 0.18;
  }

  .text-fivespages {
    width: 150px;
    position: absolute;
    top: 210px;
    left: 16px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }
  .container-pagesfive {
    position: relative;
    top: 17px;
  }
  .group-one-icon {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }

  .group-one {
    position: absolute;
    top: 250px;
    left: 16px;
    display: flex;
    align-items: flex-start;
    max-width: 190px;
  }

  .group-one-text {
    width: 130px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 12px;
  }

  .group-two {
    position: absolute;
    top: 250px;
    left: 190px;
    display: flex;
    align-items: flex-start;
    max-width: 190px;
  }

  .group-two-text {
    width: 130px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 12px;
  }

  .group-three {
    position: absolute;
    top: 380px;
    left: 16px;
    display: flex;
    align-items: flex-start;
    max-width: 150px;
  }

  .group-three-text {
    width: 130px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 12px;
  }

  .group-four {
    position: absolute;
    top: 380px;
    left: 190px;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    max-width: 150px;
  }

  .group-four-text {
    width: 130px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 12px;
  }

.contentpage-six {
    width: 100%;
    height: 496px;
    padding: 24px 16px 40px;
    display: flex;
    flex-direction: column;
  }

.text-sixpages {
    position: absolute;
    top: 28px;
    left: 16px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 11px;
    color: #FFF;
  }

  .text-sixpages:lang(ge) {
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 11px;
  }

  .text2-sixpages {
    position: static;
    width: 300px;
    margin-top: 40px;
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    color: #FFF;
  }

  .text2-sixpages:lang(ge) {
    font-size: 22px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
  }

  .text3-sixpages {
    position: static;
    margin-top: 16px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
    color: rgba(255,250,243,0.8);
  }

  .text3-sixpages:lang(ge) {
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }

  .partners {
    top: 60px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    padding: 0 16px;
    width: 100%;
    box-sizing: border-box;
  }

  .partner-card {
    width: 110px;
    height: 110px;
    transition: none;
  }

.partner-card:nth-child(4) {
    grid-column: 1 / 2;
    margin-left: auto;
  }

  .partner-card:nth-child(5) {
    grid-column: 2 / 3;
  }

  .partner-card:hover {
    transform: none;
    box-shadow: none;
  }

  .partner-card:active {
    transform: scale(0.97);
    transition: transform 0.1s ease;
  }

  .partner-card img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 16px;
  }

  .gradient-line-2 {
    width: 375px;
    height: 67.167px;
    position: absolute;
    left: 1px;
    top: 430px;
  }

  .contentpage-seven{
    height: 530px;
  }

  .contentpage-seven {
    position: relative;
    top: 0 !important;
    left: 0 !important;
    margin-top: 0 !important;
    width: 100%;
    height: 640px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .map-card{
    position: absolute;
    margin: 12px 16px;
    width: auto;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  }

  .map-card.center {
    position: absolute;
    width: 170px;
    height: 90px;
    border-radius: 16px;
    top: 490px;
    left: 1px;
  }

  .map-card-content {
    top: 24px;
    left: 124px;
    position: absolute;
  }
  .svg-icon3 {
    position: absolute;
    top: 20px;
    left: 26px;
    width: 18px;
    height:14px;
  }
  .svg-icon4 {
    position: absolute;
    top: 20px;
    left: 26px;
    width: 18px;
    height:14px;
  }

  .map-card.left {
    width: 345px;
    height: 100px;
    position: absolute;
    left: 1px;
    top: 370px;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 110%;
  }

  .svg-seven {
    position: absolute;
    top: 10px;
    width: 80px;
    height: 80px;
  }

  .map-card-text {
    position: absolute;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 110%;
    top: 50px;
    left: 26px;
  }

  .map-card.right {
    position: absolute;
    top: 490px;
    left: 200px;
    width: 150px;
    height: 90px;
  }

  .map-card-righttext {
    position: absolute;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 110%;
    top: 50px;
    left: 26px;
  }

}
</style>