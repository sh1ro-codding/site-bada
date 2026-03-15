<script setup>
import { ref } from "vue"
import Header3 from "@/components/Header3.vue"

import img1 from "../assets/images/projectnat1.jpg"
import img2 from "../assets/images/projectnat2.jpg"
import img3 from "../assets/images/projectnat3.jpg"
import img4 from "../assets/images/projectnat4.jpg"
const images = [img1, img2, img3, img4]
const current = ref(0)

const next = () => {
  current.value = (current.value + 1) % images.length
}

const prev = () => {
  current.value =
      (current.value - 1 + images.length) % images.length
}
</script>

<template>
  <div class="project-detail">
    <div class="contentpage-one">
      <div class="div-1">
        <Header3 />
      </div>
      <div class="div-2">
        {{ $t('project_details.navdaraantkari.title') }}
      </div>
      <div class="div-texts">
        <div class="div-3">
          {{ $t('project_details.navdaraantkari.desc1') }}
        </div>
        <div class="div-4">
          {{ $t('project_details.navdaraantkari.desc2') }}
        </div>
      </div>
      <img class="img-project" src="..\assets\images\Navdaraantkari1.webp" />
    </div>
    <div class="contentpage-three">
      <div class="line" style=""></div>
      <div class="block-div-4">
        <span class="div-textt5">{{ $t('project_details.villa_caucasus.structure') }}</span>
      </div>
      <div class="blockfive-texts">
        <div class="blockfive-1">
          {{ $t('project_details.navdaraantkari.ps1') }}<br>
          • <span class="five-texth1">{{ $t('project_details.navdaraantkari.ps1_1') }}</span>  OR<br>
          • <span class="five-texth1">{{ $t('project_details.navdaraantkari.ps1_2') }}</span> {{ $t('project_details.navdaraantkari.ps1_3') }}
        </div>
        <div class="blockfive-2">
          <span class="five-texth1">{{ $t('project_details.navdaraantkari.ps2_h') }}</span><br>
          • {{ $t('project_details.navdaraantkari.ps2_1') }}<br>
          • {{ $t('project_details.navdaraantkari.ps2_2') }}<br>
          • {{ $t('project_details.navdaraantkari.ps2_3') }}<br>
          • {{ $t('project_details.navdaraantkari.ps2_4') }}<br>
          • {{ $t('project_details.navdaraantkari.ps2_5') }}
        </div>
        <div class="blockfive-4">
          {{ $t('project_details.navdaraantkari.ps3') }}
        </div>
      </div>
      <div class="line2" style=""></div>
    </div>
    <div class="contentpage-two">
      <div class="div-block-two">
        <div class="div-block-2text">
          {{ $t('project_details.villa_caucasus.terms') }}
        </div>
        <div class="div-block-2texttwo">
          {{ $t('project_details.navdaraantkari.t1') }}
        </div>
        <div class="div-block-2texttwo">
          <span class="five-texth1">{{ $t('project_details.navdaraantkari.t2_1') }}<br>
            {{ $t('project_details.navdaraantkari.t2_2') }}</span>
        </div>
        <div class="div-block-2texttwo1">
          {{ $t('project_details.navdaraantkari.t3') }}
        </div>
      </div>
      <div class="line1" style=""></div>
    </div>
    <div class="contentpage-six">
      <div class="blocksix-text">{{ $t('project_details.shared.gallery') }}</div>
      <div class="slider">
        <img :src="images[current]" alt="" />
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
          <span style="color: #6A8042">Georgia, Tbilisi, Khosharauli Street N29a</span><br><br>
          <span class="map-card-content1">+995 500 500 255 • Monday/Friday 10:00 - 19:00</span>
        </div>
        <img class="svg-seven" src="..\assets\images\Rectangle 1498.svg" />
      </div>

      <div class="map-card center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 20 16" fill="none" class="svg-icon3">
          <path d="M18 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM17.6 4.25L11.06 8.34C10.41 8.75 9.59 8.75 8.94 8.34L2.4 4.25C2.29973 4.19371 2.21192 4.11766 2.14189 4.02645C2.07186 3.93525 2.02106 3.83078 1.99258 3.71937C1.96409 3.60796 1.9585 3.49194 1.97616 3.37831C1.99381 3.26468 2.03434 3.15581 2.09528 3.0583C2.15623 2.96079 2.23632 2.87666 2.33073 2.811C2.42513 2.74533 2.53187 2.69951 2.6445 2.6763C2.75712 2.65309 2.87328 2.65297 2.98595 2.67595C3.09863 2.69893 3.20546 2.74453 3.3 2.81L10 7L16.7 2.81C16.7945 2.74453 16.9014 2.69893 17.014 2.67595C17.1267 2.65297 17.2429 2.65309 17.3555 2.6763C17.4681 2.69951 17.5749 2.74533 17.6693 2.811C17.7637 2.87666 17.8438 2.96079 17.9047 3.0583C17.9657 3.15581 18.0062 3.26468 18.0238 3.37831C18.0415 3.49194 18.0359 3.60796 18.0074 3.71937C17.9789 3.83078 17.9281 3.93525 17.8581 4.02645C17.7881 4.11766 17.7003 4.19371 17.6 4.25Z" fill="#1E3006"/>
        </svg>
        <div class="map-card-text">
          info@badagroup.ge
        </div>
      </div>

      <div class="map-card right">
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
.project-detail {
  height: 3564px;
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
  top: 367px;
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
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
}
.div-4 {
  left: 700px;
  position: relative;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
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
  top: 400px;
  left: 32px;
  position: relative;
}

.contentpage-three {
  position: relative;
  top: -220px;
}
.block-div-4 {
  position: absolute;
  /* top: 100px; */
  left: 32px;
  color: #1E3006;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.blockfive-texts {
  display: flex;
  align-items: flex-start;
  gap: 126px;
  top: 100px;
  left: 32px;
  position: absolute;
}
.blockfive-1 {
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}

.five-texth1 {
  font-family: "badafont1";
}

.blockfive-2 {
  top: 80px;
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.blockfive-3 {
  top: 170px;
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.blockfive-4 {
  left: 696px;
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.blockfive-5 {
  position: absolute;
  left: 696px;
  top: 100px;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}

.div-textt5 {
  top: 0px;
  position: relative;
  align-self: stretch;
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
}

.general-photo1 {
  width: 679px;
  height: 476px;
  position: relative;
  gap: 8px;
  padding: 12px;
  top: 200px;
  left: 32px;
}

.contentpage-two {
  position: relative;
  top: 180px;
  width: 1440px;
  height: 841px;
}
.div-block-two{
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
  align-self: stretch;
}
.div-block-2text {
  top: 0px;
  left: 32px;
  position: relative;
  align-self: stretch;
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
}
.div-block-2texttwo {
  top: 40px;
  left: 32px;
  position: relative;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 22px;
  font-style: normal;
  font-weight: 500;
  line-height: 32px;
}
.div-block-2texttwo1 {
  top: 40px;
  left: 32px;
  position: relative;
  color: #1E3006;
  width: 50%;
  font-family: "badafont3";
  font-size: 22px;
  font-style: normal;
  font-weight: 500;
  line-height: 32px;
}

.line {
  top: -30px;
  left: 32px;
  position: absolute;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line1 {
  top: 100px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line2 {
  top: 360px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}

.contentpage-six {
  position: relative;
  top: -170px;
  left: 32px;
}
.blocksix-text {
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-weight: 500;
  line-height: 80px;
  letter-spacing: -1.56px;
  margin-bottom: 32px;
}
.slider {
  position: relative;
  width: 1376px;
  height: 700px;
  border-radius: 24px;
  overflow: hidden;
}
.slider img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.7);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  font-size: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.arrow.left { left: 16px; }
.arrow.right { right: 16px; }

.contentpage-seven {
  position: relative;
  top: -120px;
  width: 1440px;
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
  font-weight: 400;
  line-height: 110%;
  top: 66px;
  left: 26px;
}

@media (max-width: 767px) {

  .project-detail {
    height: auto;
    min-height: auto;
    overflow: visible;
  }

  /* ---- Hero ---- */
  .contentpage-one {
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    border-radius: 0;
  }

  .div-1 { width: 100%; padding: 16px; box-sizing: border-box; }

  .div-2 {
    position: relative; top: auto; left: auto;
    width: 100%; font-size: 28px; font-weight: 500; line-height: 36px;
    letter-spacing: -0.56px; padding: 24px 16px 16px 16px; box-sizing: border-box;
  }

  .img-project {
    position: relative; top: auto; left: auto;
    width: calc(100% - 32px); margin: 0 16px;
    height: auto; aspect-ratio: 16/9; object-fit: cover;
    border-radius: 16px; display: block;
  }

  .div-texts {
    position: relative; top: auto; left: auto;
    display: flex; flex-direction: column; gap: 12px;
    padding: 16px 16px 0 16px; width: 100%; box-sizing: border-box;
  }

  .div-3, .div-4 {
    position: relative; top: auto; left: auto;
    width: 100%; font-size: 12px; font-weight: 400; line-height: 140%; text-align: left;
  }

  /* ---- Project Structure ---- */
  .contentpage-three {
    position: relative; top: 0 !important; left: 0 !important; margin-top: 0 !important;
    width: 100%; height: auto; display: flex; flex-direction: column; padding: 24px 0;
  }

  .line {
    position: relative; top: auto !important; left: auto !important;
    margin: 0 16px 24px 16px; width: calc(100% - 32px); height: 0;
  }

  .block-div-4 {
    position: relative; top: auto; left: auto;
    padding: 0 16px 16px 16px;
  }

  .div-textt5 {
    font-size: 28px; font-weight: 500; line-height: 34px; letter-spacing: -0.5px; top: auto;
  }

  .blockfive-texts {
    position: relative; top: auto; left: auto;
    display: flex; flex-direction: column; gap: 12px; padding: 0 16px;
  }

  .blockfive-1, .blockfive-2, .blockfive-3, .blockfive-4, .blockfive-5 {
    position: relative; top: auto; left: auto;
    width: 100%; font-size: 12px; line-height: 140%; text-align: left;
  }

  .line2 {
    position: relative; top: auto !important; left: auto !important;
    margin: 24px 16px 0 16px; width: calc(100% - 32px); height: 0;
  }

  /* ---- Terms of Payment ---- */
  .contentpage-two {
    position: relative; top: 0 !important; left: 0 !important; margin-top: 0 !important;
    width: 100%; height: auto; display: flex; flex-direction: column; padding: 24px 0;
  }

  .div-block-two { display: flex; flex-direction: column; gap: 12px; padding: 0 16px; }

  .div-block-2text {
    position: relative; top: auto; left: auto;
    font-size: 28px; font-weight: 500; line-height: 34px; letter-spacing: -0.5px;
  }

  .div-block-2texttwo, .div-block-2texttwo1 {
    position: relative; top: auto; left: auto;
    width: 100%; font-size: 13px; font-weight: 500; line-height: 140%;
  }

  .line1 {
    position: relative; top: auto !important; left: auto !important;
    margin: 24px 16px 0 16px; width: calc(100% - 32px); height: 0;
  }

  /* ---- Gallery ---- */
  .contentpage-six {
    position: relative; top: 0 !important; left: 0 !important; margin-top: 0 !important;
    width: 100%; height: auto; display: flex; flex-direction: column; padding: 24px 0;
  }

  .blocksix-text {
    position: relative; top: auto; left: auto; margin-bottom: 0;
    font-size: 28px; font-weight: 500; line-height: 34px;
    letter-spacing: -0.5px; padding: 0 16px 16px 16px;
  }

  .slider {
    position: relative; top: 0 !important; left: 0 !important;
    width: calc(100% - 32px); max-width: none !important; height: auto !important;
    margin: 0 16px; border-radius: 16px; overflow: hidden; aspect-ratio: 4/3;
  }

  .slider img { width: 100%; height: 100%; object-fit: cover; border-radius: 16px; }

  .arrow { width: 36px; height: 36px; font-size: 20px; top: 50%; transform: translateY(-50%); }

  /* ---- Map ---- */
  .contentpage-seven {
    position: relative; top: 0 !important; left: 0 !important; margin-top: 0 !important;
    width: 100%; height: 640px; overflow: hidden; display: flex; flex-direction: column;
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
    top: 470px;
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
    height: 120px;
    position: absolute;
    left: 1px;
    top: 330px;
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
    top: 470px;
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
