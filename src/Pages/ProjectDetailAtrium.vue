<script setup>
import { useRoute } from "vue-router"
import { ref, computed } from "vue"
import { projects } from "@/data/projects"
import Header3 from "@/components/Header3.vue"
import {useI18n} from "vue-i18n";
const { locale } = useI18n();

import imgAtrium from "../assets/images/Atrium-proj.webp"
import imgAtrium1 from "../assets/images/Atrium-proj2.webp"
import imgAtrium2 from "../assets/images/Atrium-proj3.webp"
const images = [imgAtrium, imgAtrium1, imgAtrium2]

const current = ref(0)

const next = () => {
  current.value = (current.value + 1) % images.length
}

const prev = () => {
  current.value =
      (current.value - 1 + images.length) % images.length
}

const route = useRoute()

const project = computed(() =>
    projects.find(p => p.slug === route.params.slug)
)
</script>

<template>
  <div class="project-detail">
    <div class="contentpage-one">
      <div class="div-1">
        <Header3 />
      </div>
      <div class="div-2">
        {{ $t('project_details.atrium.title') }}
      </div>
      <div class="div-texts">
        <div class="div-3">
          {{ $t('project_details.atrium.desc1') }}
        </div>
        <div class="div-4">
          {{ $t('project_details.atrium.desc2') }}
        </div>
        <div class="div-6">
          {{ $t('project_details.atrium.desc3_1') }}<span class="five-texth1">{{ $t('project_details.atrium.desc3_h') }}</span>{{ $t('project_details.atrium.desc3_2') }}
        </div>
      </div>
      <img class="img-project" :src="imgAtrium" alt="Atrium-proj" />
      <div class="line"></div>
    </div>
    <div class="contentpage-two">
      <div class="div-8" :lang="locale">
        {{ $t('project_details.atrium.offers_h') }}
      </div>
      <div class="div-7">
        • {{ $t('project_details.atrium.offers_1_1') }}<br>
        • {{ $t('project_details.atrium.offers_1_2') }}<br>
        • {{ $t('project_details.atrium.offers_1_3') }}<br>
        • {{ $t('project_details.atrium.offers_1_4') }}<br>
        • {{ $t('project_details.atrium.offers_1_5') }}
      </div>
      <div class="div-9">
        • {{ $t('project_details.atrium.offers_2_1') }}<br>
        • {{ $t('project_details.atrium.offers_2_2') }}<br>
        • {{ $t('project_details.atrium.offers_2_3') }}<br>
        • {{ $t('project_details.atrium.offers_2_4') }}
      </div>
      <div class="line1"></div>
    </div>
    <div class="contentpage-six">
      <div class="blocksix-text">{{ $t('project_details.shared.gallery') }}</div>
      <div class="slider">
        <img :src="images[current]" alt="Atrium gallery" />
        <button class="arrow left" @click="prev">‹</button>
        <button class="arrow right" @click="next">›</button>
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
  </div>
</template>

<style scoped>
.project-detail{
  height: 3191px;
}

.contentpage-one {
  width: 1440px;
  height: 1580px;
  border-radius: 24px 24px 24px 24px;
}
.div-1 {
  padding: 24px 24px 0px 24px;
}
.div-texts {
  display: flex;
  align-items: flex-start;
  gap: 126px;
  top: 317px;
  left: 32px;
  position: absolute;
}

.div-2 {
  top: 197px;
  left: 32px;
  position: absolute;
  color:#1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
  align-self: stretch;
}

.div-3 {
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.div-4 {
  position: absolute;
  width: 568px;
  top: 150px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.div-6 {
  position: absolute;
  left: 696px;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.div-7 {
  position: absolute;
  left: 32px;
  top: 1450px;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}

.div-8 {
  top: 1250px;
  left: 32px;
  position: absolute;
  color:#1E3006;
  width: 50%;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
  align-self: stretch;
}

.div-8:lang(ge) {
  width: 900px;
}

.div-9 {
  position: absolute;
  left: 702px;
  top: 1450px;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.div-10 {
  position: absolute;
  left: 702px;
  top: 1390px;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.img-project {
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  border-radius: 24px;
  width: 1376px;
  height: 774px;
  aspect-ratio: 16/9;
  top: 560px;
  left: 32px;
  position: absolute;
  object-fit: cover;
}
.contentpage-two {
  width: 1440px;
  height: 841px;
  position: relative;
  top: -1400px;
}
.line {
  top: 1280px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px;
}
.line1 {
  top: 1675px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px;
}

.five-texth1 {
  font-family: "badafont1";
  font-weight: 600;
}

.contentpage-six {
  left: 32px;
  position: relative;
  top: -520px;
  width: 1376px;
}
.blocksix-text {
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
  margin-bottom: 32px;
}
.slider {
  position: relative;
  width: 100%;
  height: 680px;
  border-radius: 24px;
  overflow: hidden;
}
.slider img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 250, 243, 0.85);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  font-size: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1E3006;
  transition: background 0.2s;
}
.arrow:hover {
  background: #fff;
}
.arrow.left { left: 16px; }
.arrow.right { right: 16px; }

.contentpage-seven {
  position: relative;
  margin-top: 48px;
  top: -520px;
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
  font-family: "badafont3";
  top: 24px;
  left: 144px;
  position: absolute;
}
.map-card.left {
  font-family: "badafont3";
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
  font-family: "badafont3";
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
  font-family: "badafont3";
  font-size: 18px;
  color: #1E3006;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  top: 84px;
  left: 26px;
}
.map-card.right {
  font-family: "badafont3";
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
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 110%;
  top: 66px;
  left: 26px;
}

@media (max-width: 767px) {

  .project-detail {
    height: auto !important;
    min-height: unset !important;
    overflow: visible;
    display: flex;
    flex-direction: column;
  }

  .contentpage-one {
    position: relative !important;
    width: 100%;
    height: auto !important;
    display: flex;
    flex-direction: column;
    border-radius: 0;
    overflow: visible;
  }

  .div-1 {
    width: 100%;
    padding: 16px;
    box-sizing: border-box;
  }

  .div-2 {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: 100%;
    font-size: 28px;
    font-weight: 500;
    line-height: 36px;
    letter-spacing: -0.56px;
    color: #1E3006;
    padding: 24px 16px 16px 16px;
    box-sizing: border-box;
  }

  .div-texts {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 16px;
    width: 100%;
    box-sizing: border-box;
  }

  .div-3,
  .div-4,
  .div-6 {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: 100%;
    font-family: "badafont3";
    font-size: 12px;
    font-weight: 400;
    line-height: 140%;
    text-align: left;
  }

  .img-project {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: calc(100% - 32px);
    margin: 16px 16px 0 16px;
    height: auto;
    aspect-ratio: 16/9;
    object-fit: cover;
    border-radius: 16px;
    display: block;
  }

  .line {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    margin: 24px 16px;
    width: calc(100% - 32px);
    height: 0;
  }

  .contentpage-two {
    position: relative !important;
    top: 0 !important;
    left: 0 !important;
    transform: none !important;
    margin-top: 0 !important;
    width: 100%;
    height: auto !important;
    display: flex;
    flex-direction: column;
    padding: 0 0 24px 0;
  }

  .div-8 {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: 100%;
    font-size: 24px;
    font-weight: 500;
    line-height: 30px;
    letter-spacing: -0.5px;
    color: #1E3006;
    padding: 24px 16px 16px 16px;
    box-sizing: border-box;
  }

  .div-8:lang(ge) {
    width: 350px;
  }

  .div-7,
  .div-9 {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: 100%;
    font-family: "badafont3";
    font-size: 12px;
    font-weight: 400;
    line-height: 160%;
    text-align: left;
    padding: 0 16px;
    box-sizing: border-box;
  }

  .line1 {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    margin: 24px 16px 0 16px;
    width: calc(100% - 32px);
    height: 0;
  }

  .contentpage-six {
    position: relative !important;
    top: 0 !important;
    left: 0 !important;
    transform: none !important;
    margin-top: 0 !important;
    width: 100%;
    height: auto !important;
    display: flex;
    flex-direction: column;
    padding: 24px 0;
  }

  .blocksix-text {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    font-size: 28px;
    font-weight: 500;
    line-height: 34px;
    letter-spacing: -0.5px;
    color: #1E3006;
    padding: 0 16px 16px 16px;
    margin-bottom: 0;
  }

  .slider {
    position: relative !important;
    top: 0 !important;
    left: 0 !important;
    width: calc(100% - 32px);
    max-width: none !important;
    height: auto !important;
    margin: 0 16px;
    border-radius: 16px;
    overflow: hidden;
    aspect-ratio: 4/3;
  }

  .slider img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 16px;
  }

  .arrow {
    width: 36px;
    height: 36px;
    font-size: 20px;
    top: 50%;
    transform: translateY(-50%);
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

  .map-card {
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
    height: 14px;
  }

  .svg-icon4 {
    position: absolute;
    top: 20px;
    left: 26px;
    width: 18px;
    height: 14px;
  }

  .map-card.left {
    width: 345px;
    height: 100px;
    position: absolute;
    left: 1px;
    top: 370px;
    font-family: "badafont3";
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
    font-family: "badafont3";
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
    font-family: "badafont3";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 110%;
    top: 50px;
    left: 26px;
  }
}
</style>