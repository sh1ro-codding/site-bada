<script setup>
import Header2 from "@/components/Header2.vue"
import { ref, computed } from "vue"
import { projects as allProjects } from "@/data/projects"
import {useI18n} from "vue-i18n";
const { t, locale } = useI18n()

const activeTab = ref("current")
const imageErrors = ref({})

const filteredProjects = computed(() =>
    allProjects.filter(p => p.status === activeTab.value)
)

const getProjectImage = (project) => {
  if (!project) return ""
  return project.image || project.imageUrl || project.cover || ""
}

const onImageError = (projectId) => {
  if (!projectId) return
  imageErrors.value = {
    ...imageErrors.value,
    [projectId]: true
  }
}

function toMtavruli(str) {
  return Array.from(str).map(ch => {
    const cp = ch.codePointAt(0);

    if (cp >= 0x10D0 && cp <= 0x10F6) {
      return String.fromCodePoint(cp + 0x0BC0);
    }
    return ch;
  }).join("");
}
</script>

<template>
  <div class="page-wrapper">
    <div class="contentpage-one">
      <div class="div-1">
        <Header2 />
      </div>
      <div class="reviews-clients">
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
        <div class="reviews">{{ $t("ourprojects.title") }}</div>
        <div class="clients" :lang="locale">
          {{ locale === 'ge' ? toMtavruli($t('ourprojects.subtitle')) : $t('ourprojects.subtitle') }}
        </div>
        <div class="clients2" :lang="locale">{{ $t("ourprojects.foot") }}</div>
        <div class="gradient-line"></div>
      </div>
    </div>
    <div class="contentpage-two">
      <div class="tabs">
        <button
            class="tab"
            :class="{ active: activeTab === 'current' }"
            @click="activeTab = 'current'"
        >
          {{ $t("ourprojects.current") }}
        </button>
        <button
            class="tab"
            :class="{ active: activeTab === 'finished' }"
            @click="activeTab = 'finished'"
        >
          {{ $t("ourprojects.finished") }}
        </button>
      </div>
      <div class="projects-grid">
        <div v-if="filteredProjects.length === 0" style="text-align: center; padding: 20px; color: #1E3006; font-family: 'badafont2'; grid-column: 1 / -1;">
          No projects found.
        </div>
        <div
            v-for="project in filteredProjects"
            :key="project.id"
            class="project-card"
        >
          <div class="project-card-media">
            <img
                v-if="getProjectImage(project) && !imageErrors[project.id]"
                :src="getProjectImage(project)"
                :alt="$t('projects.items.' + project.slug) || 'Project image'"
                loading="lazy"
                @error="onImageError(project.id)"
            />
            <div v-else class="project-card-placeholder">
              <span>{{ $t('projects.items.' + project.slug) || "Project" }}</span>
            </div>
          </div>
          <div class="card-footer">
            <span class="title-proj">{{ $t('projects.items.' + project.slug) }}</span>
            <RouterLink
                :to="`/${$route.params.lang || 'en'}/projects/${project.slug}`"
                class="read-more"
            >
              {{ $t("ourprojects.readMore") }}
            </RouterLink>
          </div>
        </div>
      </div>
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
          <strong style="color: #6A8042">Our Office</strong><br>
          Georgia, Tbilisi, G.Saakadze Str N2<br><br>
          <span class="map-card-content1">+995 500 500 255 • Monday / Friday 10:00 – 19:00</span>
        </div>
        <img src="..\assets\images\footer_png.png" />
      </div>
      <div class="map-card center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 20 16" fill="none" class="svg-icon3">
          <path d="M18 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM17.6 4.25L11.06 8.34C10.41 8.75 9.59 8.75 8.94 8.34L2.4 4.25C2.29973 4.19371 2.21192 4.11766 2.14189 4.02645C2.07186 3.93525 2.02106 3.83078 1.99258 3.71937C1.96409 3.60796 1.9585 3.49194 1.97616 3.37831C1.99381 3.26468 2.03434 3.15581 2.09528 3.0583C2.15623 2.96079 2.23632 2.87666 2.33073 2.811C2.42513 2.74533 2.53187 2.69951 2.6445 2.6763C2.75712 2.65309 2.87328 2.65297 2.98595 2.67595C3.09863 2.69893 3.20546 2.74453 3.3 2.81L10 7L16.7 2.81C16.7945 2.74453 16.9014 2.69893 17.014 2.67595C17.1267 2.65297 17.2429 2.65309 17.3555 2.6763C17.4681 2.69951 17.5749 2.74533 17.6693 2.811C17.7637 2.87666 17.8438 2.96079 17.9047 3.0583C17.9657 3.15581 18.0062 3.26468 18.0238 3.37831C18.0415 3.49194 18.0359 3.60796 18.0074 3.71937C17.9789 3.83078 17.9281 3.93525 17.8581 4.02645C17.7881 4.11766 17.7003 4.19371 17.6 4.25Z" fill="#6A8042"/>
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
  </div>
</template>

<style scoped>
.page-wrapper {
  overflow: hidden;
}

.contentpage-one {
  width: 1440px;
  height: 841px;
  background-image: url("../assets/images/ourproj-photo.png");
  background-repeat: no-repeat;
  background-size: auto;
}

.div-1 {
  padding: 24px 24px 0px 24px;
}

.reviews-clients {
  width: 1440px;
  height: 577px;
  left: 0px;
  top: 438px;
  border-radius: 32px;
  position: relative;
  background: #1E3006;
  overflow: hidden;
}

.reviews {
  color: #FFFAF3;
  font-size: 18px;
  font-family: Helvetica;
  font-weight: 400;
  line-height: 22px;
  top: 48px;
  left: 32px;
  position: absolute;
  word-wrap: break-word
}

.clients {
  width: 560.694px;
  color: #FFFAF3;
  font-size: 80px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  font-family: Badafont3;
  top: 110px;
  left: 32px;
  position: absolute;
  word-wrap: break-word;
}

.clients:lang(ge) {
  width: 718px;
  font-size: 70px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.images-frames {
  left: 155px;
  position: relative;
}

.clients2 {
  position: absolute;
  width: 560.694px;
  top: 230px;
  left: 32px;
  color: rgba(255, 250, 243, 0.60);
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.clients2:lang(ge) {
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.gradient-line {
  width: 1440px;
  height: 130px;
  position: absolute;
  border-radius: 0 0 24px 24px;
  top: 450px;
  background: linear-gradient(180deg, rgba(30, 48, 6, 0) 0%, #4B641E 100%);
}

.contentpage-two {
  padding: 32px;
  padding-bottom: 80px;
  background: #FFFAF3;
  width: 1440px;
  position: relative;
  height: auto;
  margin-top: 300px;
}

.tabs {
  display: flex;
  gap: 24px;
  position: relative;
  padding-bottom: 12px;
  margin-bottom: 32px;
}

.tabs::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: rgba(30, 48, 6, 0.15);
}

.tab {
  background: none;
  border: none;
  padding: 0;
  font-family: "badafont2";
  font-size: 36px;
  color: rgba(30, 48, 6, 0.35);
  cursor: pointer;
  position: relative;
}

.tab.active {
  color: #6A8042;
  font-weight: 500;
}

.tab.active::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -13px;
  width: 100%;
  height: 2px;
  background: #6A8042;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.project-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
}

.project-card-media {
  width: 100%;
  height: 260px;
  background: #f4f1e7;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.project-card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.project-card-placeholder {
  width: 100%;
  height: 100%;
  padding: 16px;
  display: flex;
  align-items: flex-end;
  background: linear-gradient(180deg, rgba(30, 48, 6, 0.05) 0%, rgba(30, 48, 6, 0.15) 100%);
  color: #1E3006;
  font-family: "badafont2";
  font-size: 20px;
}

.card-footer {
  padding: 12px 16px;
  display: flex;
  color: #1E3006;
  justify-content: space-between;
  align-items: center;
  font-family: "badafont2";
  font-size: 24px;
}

.title-proj {
  width: 370px;
}


.read-more {
  position: relative;
  padding: 18px 24px 16px 24px;
  background: #1E3006;
  color: #FFFAF3;
  border-radius: 100px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  display: flex;
  border: none;
  outline: none;
  cursor: pointer;
  transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}

.read-more:hover {
  transform: scale(1.05);
  background: #C04A0E;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.buttoncta:hover .text-three {
  color: #FFFFFF;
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
  color: #6A8042;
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

@media (max-width: 767px) {
  .contentpage-one,
  .contentpage-two {
    width: 100%;
    max-width: 100%;
  }

  .contentpage-one {
    height: 490px;
  }

  .div-1 {
    padding: 16px;
  }

  .reviews-clients {
    width: 100%;
    height: 220px;
    left: 0px;
    top: 300px;
    border-radius: 12px;
    position: relative;
    background: #1E3006;
    overflow: hidden;
  }

  .reviews {
    font-family: Helvetica;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 11px;
    text-transform: uppercase;
    top: 35px;
    left: 16px;
    position: absolute;
    word-wrap: break-word
  }

  .clients {
    width: 149.637px;
    color: #FFFAF3;
    font-size: 28px;
    font-style: normal;
    font-weight: 500;
    line-height: 80%;
    top: 70px;
    left: 16px;
    position: absolute;
    word-wrap: break-word;
  }

  .clients:lang(ge) {
    top: 60px;
    font-size: 28px;
    font-style: normal;
    font-weight: 500;
    line-height: 80%;
    text-transform: uppercase;
    width: 212px;
  }

  .clients2 {
    position: absolute;
    width: 212px;
    top: 130px;
    left: 16px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }

  .clients2:lang(ge) {
    width: 212px;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
    top: 115px;
  }

  .gradient-line {
    width: 100%;
    height: 67.167px;
    position: absolute;
    border-radius: 0 0 12px 12px;
    top: 154px;
    background: linear-gradient(180deg, rgba(30, 48, 6, 0) 0%, #4B641E 100%);
  }

  .contentpage-two {
    padding: 32px;
    padding-bottom: 60px;
    background: #FFFAF3;
    width: 100%;
    position: relative;
    margin-top: 120px;
    height: auto;
  }

  .tabs {
    display: flex;
    gap: 12px;
    position: relative;
    padding-bottom: 10px;
    margin-bottom: 24px;
  }

  .tabs::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: rgba(30, 48, 6, 0.15);
  }

  .tab {
    background: none;
    border: none;
    padding: 0;
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.4px;
    cursor: pointer;
    position: relative;
  }

  .tab.active {
    color: #6A8042;
    font-weight: 500;
  }

  .tab.active::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 100%;
    height: 2px;
    background: #6A8042;
  }

  .projects-grid {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .project-card {
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
  }

  .project-card-media {
    width: 100%;
    height: 260px;
    background: #f4f1e7;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .project-card img {
    width: 100%;
    height: 260px;
    object-fit: cover;
  }

  .project-card-placeholder {
    width: 100%;
    height: 100%;
    padding: 16px;
    display: flex;
    align-items: flex-end;
    background: linear-gradient(180deg, rgba(30, 48, 6, 0.05) 0%, rgba(30, 48, 6, 0.15) 100%);
    color: #1E3006;
    font-family: "badafont2";
    font-size: 20px;
  }

  .card-footer {
    padding: 12px 12px;
    display: flex;
    flex-direction: row;
    color: #1E3006;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;
  }

  .title-proj {
    width: 185px;
  }

  .read-more {
    background: #1E3006;
    color: #FFFAF3;
    display: inline-flex;
    height: 30px;
    width: 110px;
    padding: 10px;
    text-align: center;
    justify-content: center;
    align-items: center;
    gap: 8px;
    border: none;
    outline: none;
    border-radius: 50px;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 7.233px;
    cursor: pointer;
  }

  .contentpage-seven {
    position: relative;
    top: 0;

    height: 560px;
    width: 100%;
    overflow: hidden;
  }

  .map-card {
    position: absolute;
    margin: 0;
    border-radius: 10px;
    width: auto;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  }

  .map-card.left {
    width: calc(100% - 32px);
    max-width: 345px;
    height: 120px;
    left: 16px;
    top: 320px;
    bottom: auto;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 110%;
  }

  .map-card.center {
    width: 170px;
    height: 90px;
    border-radius: 16px;
    top: 450px;
    left: 16px;
    bottom: auto;
  }

  .map-card.right {
    width: 150px;
    height: 90px;
    top: 450px;
    left: 200px;
    right: auto;
    bottom: auto;
  }

  .map-card-content {
    top: 24px;
    left: 124px;
    position: absolute;
  }

  .svg-seven {
    position: absolute;
    top: 10px;
    width: 80px;
    height: 80px;
  }

  .svg-icon3 {
    position: absolute;
    top: 20px;
    left: 26px;
    width: 18px;
    height: 14px;
  }

  .svg-icon4 {
    position: absolute;
    top: 20px;
    left: 26px;
    width: 18px;
    height: 14px;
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