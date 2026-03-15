<script setup>
import { onMounted, onUnmounted, nextTick, watch, ref } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()
const isMobile = ref(false)
const isTablet = ref(false)

const setPageScale = () => {
    const viewportWidth = window.innerWidth
    
    // Logic: if viewport < 768, we treat it as mobile design (375px base)
    // otherwise desktop design (1440px base)
    if (viewportWidth < 744) {
        // Mobile (< 744px)
        isMobile.value = true
        isTablet.value = false
        const baseWidth = 375
        const scale = viewportWidth / baseWidth
        document.documentElement.style.setProperty("--page-scale", String(scale))
    } else if (viewportWidth < 1280) {
        // Tablet (744px <= width < 1280px)
        isMobile.value = false
        isTablet.value = true
        const baseWidth = 744
        const scale = viewportWidth / baseWidth
        document.documentElement.style.setProperty("--page-scale", String(scale))
    } else {
        isMobile.value = false
        isTablet.value = false
        const baseWidth = 1440
        // Desktop scaling logic as before:
        // targetScale = 1920 / 1440 = 1.333
        // scale = min(1.333, viewport / 1440)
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
  overflow: visible; /* allows scaling content to overflow if needed, but usually we want hidden for x-scroll */
  overflow-x: hidden;
  display: flex;
  justify-content: center; /* keep centered on large screens */
  transform-origin: top center;
}

.page-content {
  /* Default Desktop Styles (1440px base) */
  width: 1440px;
  zoom: var(--page-scale, 1);
  /* origin for zoom is typically top-left by default in some browsers, 
     but 'zoom' property behavior varies. 
     Usually zoom scales layout size directly. */
}

.page-mobile {
  /* Mobile Styles (375px base) */
  width: 375px;
  /* overflow: hidden; optional, depends on content */
}

.page-tablet {
  /* Tablet Styles (744px base) */
  width: 744px;
}

/* Fix for Firefox which doesn't support zoom well, but typically we assume 
   this project targets browsers where zoom works or standard transform fallback 
   isn't requested yet. Sticking to 'zoom' as per original code. */
</style>
