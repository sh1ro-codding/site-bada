<script setup>
import { onMounted, onUnmounted, nextTick, watch, ref } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()
const isMobile = ref(false)
const isTablet = ref(false)

const setPageScale = () => {
    const viewportWidth = window.innerWidth

    if (viewportWidth < 744) {
        isMobile.value = true
        isTablet.value = false
        const baseWidth = 375
        const scale = viewportWidth / baseWidth
        document.documentElement.style.setProperty("--page-scale", String(scale))
    } else if (viewportWidth < 1280) {
        isMobile.value = false
        isTablet.value = true
        const baseWidth = 744
        const scale = viewportWidth / baseWidth
        document.documentElement.style.setProperty("--page-scale", String(scale))
    } else {
        isMobile.value = false
        isTablet.value = false
        const baseWidth = 1440
        const targetScale = 1920 / baseWidth
        const scale = Math.min(targetScale, viewportWidth / baseWidth)
        document.documentElement.style.setProperty("--page-scale", String(scale))
    }
}

onMounted(() => {
  nextTick(() => {
    setPageScale()
  })
  window.addEventListener("resize", setPageScale)
})

onUnmounted(() => {
  window.removeEventListener("resize", setPageScale)
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    setPageScale()
  }
)
</script>

<template>
  <div class="page-outer">
    <div :class="['page-content', { 'page-mobile': isMobile, 'page-tablet': isTablet }]">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.page-outer {
  width: 100%;
  overflow: visible;
  overflow-x: hidden;
  display: flex;
  justify-content: center;
  transform-origin: top center;
}

.page-content {

  width: 1440px;
  zoom: var(--page-scale, 1);

}

.page-mobile {

  width: 375px;

}

.page-tablet {

  width: 744px;
}

</style>
