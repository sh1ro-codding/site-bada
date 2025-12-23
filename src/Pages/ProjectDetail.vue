<script setup>
import { useRoute } from "vue-router"
import {  ref, computed } from "vue"
import { projects } from "@/data/projects"
import Header3 from "@/components/Header3.vue";

import img1 from "../assets/images/imagesd.png"
import img2 from "../assets/images/project4.png"
import img3 from "../assets/images/project.png"
const images = [img1, img2, img3]
const current = ref(0)

const next = () => {
  current.value = (current.value + 1) % images.length
}

const prev = () => {
  current.value =
      (current.value - 1 + images.length) % images.length
}

const isImageOpen = ref(false)

const openImage = () => {
  isImageOpen.value = true
}

const closeImage = () => {
  isImageOpen.value = false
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
          Villa Caucasus
        </div>
      <div class="div-texts">
        <div class="div-3">
          "Villa Kavkasioni" is one of the ongoing large projects of the construction company Bada Construction.
        </div>
        <div class="div-4">
          The project "Villa Kavkasioni" includes 16 1-storey residential houses of premium class and modern standards, which will be distinguished by sophisticated design.
        </div>
        <div class="div-5">
          "Villa Caucasus" project will offer customers two individual houses with different designs and volumes - villas with a yard and a parking space. Ecologically clean products will be used for the project: natural wood material and high quality aluminum doors and windows, energy efficient glass, which fully meet the requirements of the high segment.
        </div>
        <div class="div-6">
          The main value of the project is ecologically clean environment. The location where the villas will be planted is naturally green. And in the yard we will be able to arrange recreation areas. Amazing views of the Caucasus ridge or Saguramo plain can be seen from each apartment.
        </div>
        <div class="div-7">
          Saguramo is the best place for those who want to live in an ecologically clean, quiet and beautiful environment, a short distance from the capital.
        </div>
      </div>
      <div class="div-view-map">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="18" viewBox="0 0 14 18" fill="none">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M6.29142 17.5797C6.29142 17.5797 0 12.2396 0 6.98509C0 5.13253 0.730206 3.35584 2.02998 2.04589C3.32975 0.735927 5.09263 0 6.93079 0C8.76894 0 10.5318 0.735927 11.8316 2.04589C13.1314 3.35584 13.8616 5.13253 13.8616 6.98509C13.8616 12.2396 7.57015 17.5797 7.57015 17.5797C7.22015 17.9045 6.64402 17.901 6.29142 17.5797ZM6.93079 10.0411C7.32898 10.0411 7.72328 9.96202 8.09117 9.80844C8.45905 9.65487 8.79332 9.42976 9.07489 9.14599C9.35646 8.86222 9.57981 8.52533 9.73219 8.15456C9.88457 7.78379 9.963 7.38641 9.963 6.98509C9.963 6.58377 9.88457 6.18639 9.73219 5.81562C9.57981 5.44485 9.35646 5.10796 9.07489 4.82419C8.79332 4.54041 8.45905 4.31531 8.09117 4.16174C7.72328 4.00816 7.32898 3.92911 6.93079 3.92911C6.12659 3.92911 5.35533 4.25108 4.78668 4.82419C4.21803 5.39729 3.89857 6.17459 3.89857 6.98509C3.89857 7.79558 4.21803 8.57288 4.78668 9.14599C5.35533 9.7191 6.12659 10.0411 6.93079 10.0411Z" fill="#E73D00"/>
        </svg>
        <div class="div-map-text">
          <a href="https://www.google.ru/maps/place//@41.8988204,44.8075877,17z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D">View on Google maps</a>
        </div>
      </div>
      <img class="img-project" src="..\assets\images\project.png" />
      <div class="line" style=""></div>
    </div>
    <div class="contentpage-two">
      <div class="div-block-two">
        <div class="div-block-2text">
          Project structure
        </div>
        <div class="div-block-2texttwo">
          General plan
        </div>
      </div>
      <div class="div-block-theree">
        <div class="project-img">
          <img class="img-project2" src="..\assets\images\project3.png" alt="Plan" />
          <div class="project-loop-img">
            <button class="image-overlay-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <g clip-path="url(#clip0_482_241)">
                  <path d="M10.6666 2H14.6666V6H13.3333V3.33333H10.6666V2ZM1.33331 2H5.33331V3.33333H2.66665V6H1.33331V2ZM13.3333 12.6667V10H14.6666V14H10.6666V12.6667H13.3333ZM2.66665 12.6667H5.33331V14H1.33331V10H2.66665V12.6667Z" fill="#FFFAF3"/>
                </g>
                <defs>
                  <clipPath id="clip0_482_241">
                    <rect width="16" height="16" fill="white"/>
                  </clipPath>
                </defs>
              </svg>
            </button>
          </div>
        </div>
        <div class="div-block-2textthree">
          <span class="div-textt">01</span>
          <span class="div-textt1">Villa Premium</span>

          <div class="div-textt2">
          <ul>
            <li>Total floor area: 110.6 m²</li><br>
            <li>Functional zoning with a clear separation between private and shared spaces</li><br>
            <li>Spacious living and dining area designed for natural light and daily use</li><br>
            <li>Bedrooms arranged to ensure privacy and acoustic comfort</li><br>
            <li>Compact and efficient circulation areas to maximize usable space</li><br>
            <li>Bathrooms and utility zones positioned for practical engineering solutions</li><br>
            <li>Logical layout supporting flexible interior furnishing and future adaptation</li><br>
          </ul>
          </div>

          <button class="button-texts">
            <span class="span-text">View example</span>
          </button>
          </div>
      </div>
      <div class="project-img">
        <img class="img-project2" style="width: 1376px; height: 836.678px;" src="..\assets\images\project4.png" alt="Plan" />
        <div class="project-loop-img">
          <button class="image-overlay-btn1">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <g clip-path="url(#clip0_482_241)">
                <path d="M10.6666 2H14.6666V6H13.3333V3.33333H10.6666V2ZM1.33331 2H5.33331V3.33333H2.66665V6H1.33331V2ZM13.3333 12.6667V10H14.6666V14H10.6666V12.6667H13.3333ZM2.66665 12.6667H5.33331V14H1.33331V10H2.66665V12.6667Z" fill="#FFFAF3"/>
              </g>
              <defs>
                <clipPath id="clip0_482_241">
                  <rect width="16" height="16" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>
      </div>
      <div class="line1" style=""></div>
    </div>
    <div class="contentpage-three">
      <img class="img-project3" src="..\assets\images\project5.png" alt="Plan" />
      <div class="project-loop-img">
        <button class="image-overlay-btn3" style="">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <g clip-path="url(#clip0_482_241)">
              <path d="M10.6666 2H14.6666V6H13.3333V3.33333H10.6666V2ZM1.33331 2H5.33331V3.33333H2.66665V6H1.33331V2ZM13.3333 12.6667V10H14.6666V14H10.6666V12.6667H13.3333ZM2.66665 12.6667H5.33331V14H1.33331V10H2.66665V12.6667Z" fill="#FFFAF3"/>
            </g>
            <defs>
              <clipPath id="clip0_482_241">
                <rect width="16" height="16" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </button>
      </div>
      <div class="block-div-3">
        <span class="div-textt3">02</span>
        <span class="div-textt4">Villa Premium</span>

        <div class="div-textt5">
          <ul>
            <li>TTotal floor area: 85.1 m²</li><br>
            <li>Functional zoning with a clear separation between private and shared spaces</li><br>
            <li>Spacious living and dining area designed for natural light and daily use</li><br>
            <li>Bedrooms arranged to ensure privacy and acoustic comfort</li><br>
            <li>Compact and efficient circulation areas to maximize usable space</li><br>
            <li>Bathrooms and utility zones positioned for practical engineering solutions</li><br>
            <li>Logical layout supporting flexible interior furnishing and future adaptation</li><br>
          </ul>
        </div>

        <button class="button-texts">
          <span class="span-text">View example</span>
        </button>
      </div>
      <div class="project-img">
        <img class="img-project4" src="..\assets\images\project6.png" alt="Plan" />
        <div class="project-loop-img">
          <button class="image-overlay-btn1">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <g clip-path="url(#clip0_482_241)">
                <path d="M10.6666 2H14.6666V6H13.3333V3.33333H10.6666V2ZM1.33331 2H5.33331V3.33333H2.66665V6H1.33331V2ZM13.3333 12.6667V10H14.6666V14H10.6666V12.6667H13.3333ZM2.66665 12.6667H5.33331V14H1.33331V10H2.66665V12.6667Z" fill="#FFFAF3"/>
              </g>
              <defs>
                <clipPath id="clip0_482_241">
                  <rect width="16" height="16" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>
      </div>
      <div class="line2" style=""></div>
    </div>
    <div class="contentpage-four">
      <div class="blockfour-text">
        Interior Design
      </div>
      <div class="blockfour-img">
        <div class="blockfour-img1">
          <img style="border-radius: 24px;" src="..\assets\images\project7.png" />
          <div class="blockfour-img1-text">House renovation</div>
        </div>
        <div class="blockfour-img2">
          <img style="border-radius: 24px;" src="..\assets\images\project8.png" />
          <div class="blockfour-img2-text">Modern design</div>
        </div>
        <div class="blockfour-img3">
          <img style="border-radius: 24px;" src="..\assets\images\project9.png" />
          <div class="blockfour-img3-text">Contemporary design</div>
        </div>
        <div class="blockfour-img4">
          <img style="border-radius: 24px;" src="..\assets\images\project7.png" />
          <div class="blockfour-img4-text">Minimalism design</div>
        </div>
      </div>
      <div class="line3" style=""></div>
    </div>
    <div class="contentpage-five">
      <div class="blockfive-text">Terms of payment</div>
      <div class="blockfive-texts">
        <div class="blockfive-1">
          "Villa Kavkasioni" is one of the ongoing large projects of the construction company Bada Construction.
        </div>
        <div class="blockfive-2">
          The project "Villa Kavkasioni" includes 16 1-storey residential houses of premium class and modern standards, which will be distinguished by sophisticated design.
        </div>
        <div class="blockfive-3">
          "Villa Caucasus" project will offer customers two individual houses with different designs and volumes - villas with a yard and a parking space. Ecologically clean products will be used for the project: natural wood material and high quality aluminum doors and windows, energy efficient glass, which fully meet the requirements of the high segment.
        </div>
        <div class="blockfive-4">
          The main value of the project is ecologically clean environment. The location where the villas will be planted is naturally green. And in the yard we will be able to arrange recreation areas. Amazing views of the Caucasus ridge or Saguramo plain can be seen from each apartment.
        </div>
        <div class="blockfive-5">
          Saguramo is the best place for those who want to live in an ecologically clean, quiet and beautiful environment, a short distance from the capital.
        </div>
      </div>
      <div class="line4" style=""></div>
    </div>
    <div class="contentpage-six">
      <div class="blocksix-text">Gallery</div>
      <div class="slider">
        <img :src="images[current]" alt="" />

        <button class="arrow left" @click="prev">‹</button>
        <button class="arrow right" @click="next">›</button>
      </div>
      <div class="line5" style=""></div>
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
          Georgia, Tbilisi, Khosharauli Street 29a<br><br>
          <span class="map-card-content1">+995 500 500 255 • Monday / Friday 10:00 – 19:00</span>
        </div>
        <img src="..\assets\images\Rectangle 1498.svg" />
      </div>

      <div class="map-card center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 20 16" fill="none" class="svg-icon3">
          <path d="M18 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM17.6 4.25L11.06 8.34C10.41 8.75 9.59 8.75 8.94 8.34L2.4 4.25C2.29973 4.19371 2.21192 4.11766 2.14189 4.02645C2.07186 3.93525 2.02106 3.83078 1.99258 3.71937C1.96409 3.60796 1.9585 3.49194 1.97616 3.37831C1.99381 3.26468 2.03434 3.15581 2.09528 3.0583C2.15623 2.96079 2.23632 2.87666 2.33073 2.811C2.42513 2.74533 2.53187 2.69951 2.6445 2.6763C2.75712 2.65309 2.87328 2.65297 2.98595 2.67595C3.09863 2.69893 3.20546 2.74453 3.3 2.81L10 7L16.7 2.81C16.7945 2.74453 16.9014 2.69893 17.014 2.67595C17.1267 2.65297 17.2429 2.65309 17.3555 2.6763C17.4681 2.69951 17.5749 2.74533 17.6693 2.811C17.7637 2.87666 17.8438 2.96079 17.9047 3.0583C17.9657 3.15581 18.0062 3.26468 18.0238 3.37831C18.0415 3.49194 18.0359 3.60796 18.0074 3.71937C17.9789 3.83078 17.9281 3.93525 17.8581 4.02645C17.7881 4.11766 17.7003 4.19371 17.6 4.25Z" fill="#6A8042"/>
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
  min-height: 5000px;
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
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
  align-self: stretch;
}
.div-3 {
  //top: 381px;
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
.div-4 {
  top: 120px;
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
.div-5 {
  top: 220px;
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
.div-6 {
  position: absolute;
  left: 696px;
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
.div-7 {
  position: absolute;
  left: 696px;
  top: 120px;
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
.div-view-map {
  top: 680px;
  left: 32px;
  position: absolute;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.div-map-text {
  width: 568px;
  color: #6A8042;
  font-family: "Badafont2";
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 22px; /* 122.222% */
  text-decoration-line: none;
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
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
  top: 745px;
  left: 32px;
  position: absolute;
}
.contentpage-two {
  width: 1440px;
  height: 841px;
  //background-color: #1E3006;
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
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
}
.div-block-2texttwo {
  top: 40px;
  left: 32px;
  position: relative;
  color: #1E3006;
  text-align: right;
  font-family: "badafont3";
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: 32px; /* 100% */
}
.img-project2 {
  top: 100px;
  left: 32px;
  border-radius: 24px 24px 24px 24px;
  background: #FFF;
  z-index: 0;
  position: relative;
  width: 600px;
  height: 476px;
}
.div-block-2textthree {
  left: 850px;
  top: 1800px;
  position: absolute;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  font-family: "badafont3";
  gap: 20px;
  color: #1E3006;
}
.div-textt {
  color: rgba(30, 48, 6, 0.60);
  text-align: right;
  font-family: "badafont3";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 16px; /* 114.286% */
}
.div-textt1 {
  color: #1E3006;
  text-align: right;
  font-family: "badafont1";
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: 32px; /* 100% */
}

.div-textt2 {
  color: #1E3006;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
}

.button-texts {
  display: flex;
  width: 228px;
  height: 48px;
  padding: 18px 24px 16px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  aspect-ratio: 19/4;
  border-radius: 100px;
  background: #1E3006;
}

.span-text {
  display: flex;
  width: 120px;
  height: 14px;
  flex-direction: column;
  justify-content: center;
  flex-shrink: 0;
  color: #FFF;
  font-family: "badafont3";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px; /* 100% */
  text-transform: uppercase;
}

.project-img {
  position: relative;
}

.project-loop-img {
  z-index: 1;
  width: 48px;
  height: 48px;
}

.image-overlay-btn {
  position: absolute;
  top: 50%;
  left: 345px;
  transform: translate(-50%, -50%);

  width: 56px;
  height: 56px;
  border-radius: 50%;

  background: #F04A00;
  color: #fff;

  border: none;
  cursor: pointer;

  font-size: 24px;
  font-weight: bold;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.image-overlay-btn1 {
  position: absolute;
  top: 60%;
  left: 720px;
  transform: translate(-50%, -50%);

  width: 56px;
  height: 56px;
  border-radius: 50%;

  background: #F04A00;
  color: #fff;

  border: none;
  cursor: pointer;

  font-size: 24px;
  font-weight: bold;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.line {
  top: 1440px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line1 {
  top: 80px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line2 {
  top: 140px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line3 {
  top: 100px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line4 {
  top: 400px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.line5 {
  top: 125px;
  left: 32px;
  position: relative;
  width: 1376px;
  height: 0px;
  outline: 1px rgba(40, 92, 174, 0.20) solid;
  outline-offset: -0.50px
}
.contentpage-three {
  position: absolute;
  top: 3200px;
}
.img-project3 {
  top: 100px;
  left: 32px;
  z-index: 0;
  border-radius: 24px;
  position: relative;
  width: 600px;
  height: 476px;
  flex-shrink: 0;
  background: #FFF;
}
.img-project4 {
  top: 150px;
  left: 32px;
  z-index: 0;
  border-radius: 24px;
  overflow: hidden;
  position: relative;
  width: 1376px;
  height: 836.678px;
  background: #FFF;
}
.image-overlay-btn3 {
  position: absolute;
  top: 60%;
  left: 350px;
  transform: translate(-50%, -50%);

  width: 56px;
  height: 56px;
  border-radius: 50%;

  background: #F04A00;
  color: #fff;

  border: none;
  cursor: pointer;

  font-size: 24px;
  font-weight: bold;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.block-div-3 {
  position: absolute;
  top: 100px;
  left: 850px;
  color: #1E3006;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.div-textt3 {
  color: rgba(30, 48, 6, 0.60);
  text-align: right;
  font-family: "badafont3";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 16px; /* 114.286% */
}
.div-textt4 {
  color: #1E3006;
  text-align: right;
  font-family: "badafont1";
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: 32px; /* 100% */
}
.div-textt5 {
  width: 544px;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 111.111% */
}

.contentpage-four {
  position: absolute;
  top: 4800px;
  left: 32px;
  max-width: 1440px;
  max-height: 1000px;
  align-self: stretch;
}
.blockfour-text{
  color: #1E3006;
  font-family: "badafont3";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
  align-self: stretch;
}
.blockfour-img {
  top: 50px;
  position: relative;
  //width: 1376px;
  display: grid;
  row-gap: 20px;
  column-gap: 20px;
  grid-template-rows: repeat(2, fit-content(100%));
  grid-template-columns: repeat(2, fit-content(100%));
}
.blockfour-img1 {
  position: relative;
  border-radius: 24px;
  width: 678px;
  display: grid;
  height: 488px;
  //height: 488px;
  //aspect-ratio: 866.08/487.00;
}
.blockfour-img1-text {
  width: 453px;
  height: 48px;
  display: flex;
  width: 453px;
  height: 48px;
  flex-direction: column;
  justify-content: center;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
}
.blockfour-img2-text {
  width: 453px;
  height: 48px;
  display: flex;
  width: 453px;
  height: 48px;
  flex-direction: column;
  justify-content: center;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
}
.blockfour-img3-text {
  width: 453px;
  height: 48px;
  display: flex;
  width: 453px;
  height: 48px;
  flex-direction: column;
  justify-content: center;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
}
.blockfour-img4-text {
  width: 453px;
  height: 48px;
  display: flex;
  width: 453px;
  height: 48px;
  flex-direction: column;
  justify-content: center;
  color: #1E3006;
  font-family: "badafont3";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
}
.blockfour-img2 {
  width: 677.997px;
  //height: 721.342px;
  flex-shrink: 0;
  border-radius: 24px;
  //aspect-ratio: 678.00/721.34;
}
.blockfour-img3 {
  width: 677.997px;
  //height: 524.103px;
  flex-shrink: 0;
  border-radius: 24px;
  //aspect-ratio: 678.00/524.10;
}
.blockfour-img4 {
  border-radius: 24px;
  width: 866.081px;

  //height: 487px;
  //aspect-ratio: 866.08/487.00;
}
.contentpage-five {
  width: 1440px;
  height: 841px;
  top: 6120px;
  position: absolute;
  //background: #871515;
}
.blockfive-text {
  left: 32px;
  position: absolute;
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
  align-self: stretch;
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
  font-family: "Helvetica Neue";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.blockfive-2 {
  top: 60px;
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "Helvetica Neue";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.blockfive-3 {
  top: 150px;
  position: absolute;
  width: 568px;
  flex-shrink: 0;
  color: #1E3006;
  text-align: justify;
  font-family: "Helvetica Neue";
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
  font-family: "Helvetica Neue";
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
  font-family: "Helvetica Neue";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px; /* 122.222% */
}
.contentpage-six {
  width: 1440px;
  height: 841px;
  top: 6560px;
  position: absolute;
}
.blocksix-text {
  left: 32px;
  position: absolute;
  align-self: stretch;
  color: #1E3006;
  font-family: "badafont1";
  font-size: 78px;
  font-style: normal;
  font-weight: 500;
  line-height: 80px; /* 102.564% */
  letter-spacing: -1.56px;
}
.slider {
  position: relative;
  top: 100px;
  left: 32px;
  width: 100%;
  max-width: 1376px;;
  height: 680px;
  border-radius: 24px;
  overflow: hidden;        /* 🔥 ОБЯЗАТЕЛЬНО */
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
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #ff6a00;
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arrow.left {
  left: 16px;
}

.arrow.right {
  right: 16px;
}
.contentpage-seven {
  position: absolute;
  top: 7400px;
  width: 100%;
  height: 450px;
  overflow: hidden;
  z-index: 2;
}

/* сама карта */
.map {
  width: 100%;
  height: 100%;
  border: 0;
}

/* общие стили карточек */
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

/* центральная */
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
/* правая */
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
</style>