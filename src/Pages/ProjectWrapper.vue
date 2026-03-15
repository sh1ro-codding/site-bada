<script setup>
import { computed } from "vue"
import { useRoute } from "vue-router"
import { projects } from "@/data/projects"
import ProjectDetail from "./ProjectDetail.vue"
import ProjectDetailSaguramo from "./ProjectDetailSaguramo.vue"
import ProjectDetailGldani from "./ProjectDetailGldani.vue"
import ProjectDetailNavdaraantkari from "./ProjectDetailNavdaraantkari.vue"
import ProjectDetailDidiDighomi from "./ProjectDetailDidiDighomi.vue"
import ProjectDetailVarketili from "./ProjectDetailVarketili.vue"
import ProjectDetailAtrium from "./ProjectDetailAtrium.vue"
import ProjectDetailBMS from "./ProjectDetailBMS.vue"
import ProjectDetailHotelNishniadze from "./ProjectDetailHotelNishniadze.vue"
import ProjectDetailBolnisiMuseum from "./ProjectDetailBolnisiMuseum.vue"
import ProjectDetailAgroHub from "./ProjectDetailAgroHub.vue"
import ProjectDetailAgroHubTsiskvili from "./ProjectDetailAgroHubTsiskvili.vue"
import ProjectDetailAxisIppodrome from "./ProjectDetailAxisIppodrome.vue"
import ProjectDetailDirsi from "./ProjectDetailDirsi.vue"
import ProjectDetailDonaGroup from "./ProjectDetailDonaGroup.vue"
import ProjectDetailRedcoGudauri from "./ProjectDetailRedcoGudauri.vue"
import ProjectDetailHotelOrbeliani from "./ProjectDetailHotelOrbeliani.vue"

const route = useRoute()

const project = computed(() =>
    projects.find(p => p.slug === route.params.slug)
)

const templateComponent = computed(() => {
  if (!project.value) return null
  if (project.value.template === "ProjectDetailSaguramo") return ProjectDetailSaguramo
  if (project.value.template === "ProjectDetailGldani") return ProjectDetailGldani
  if (project.value.template === "ProjectDetailNavdaraantkari") return ProjectDetailNavdaraantkari
  if (project.value.template === "ProjectDetailDidiDighomi") return ProjectDetailDidiDighomi
  if (project.value.template === "ProjectDetailVarketili") return ProjectDetailVarketili
  if (project.value.template === "ProjectDetailAtrium") return ProjectDetailAtrium
  if (project.value.template === "ProjectDetailBMS") return ProjectDetailBMS
  if (project.value.template === "ProjectDetailHotelNishniadze") return ProjectDetailHotelNishniadze
  if (project.value.template === "ProjectDetailBolnisiMuseum") return ProjectDetailBolnisiMuseum
  if (project.value.template === "ProjectDetailAgroHub") return ProjectDetailAgroHub
  if (project.value.template === "ProjectDetailAgroHubTsiskvili") return ProjectDetailAgroHubTsiskvili
  if (project.value.template === "ProjectDetailAxisIppodrome") return ProjectDetailAxisIppodrome
  if (project.value.template === "ProjectDetailDirsi") return ProjectDetailDirsi
  if (project.value.template === "ProjectDetailDonaGroup") return ProjectDetailDonaGroup
  if (project.value.template === "ProjectDetailRedcoGudauri") return ProjectDetailRedcoGudauri
  if (project.value.template === "ProjectDetailHotelOrbeliani") return ProjectDetailHotelOrbeliani
  return ProjectDetail
})
</script>

<template>
  <div v-if="!project" style="display:flex;justify-content:center;align-items:center;min-height:50vh;font-family:'badafont3';font-size:18px;">
    Project not found
  </div>
  <component v-else :is="templateComponent" />
</template>
