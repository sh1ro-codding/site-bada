import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'

const LOCALE_TO_URL = { en: 'en', ge: 'ka' }

export function useLang() {
  const { locale } = useI18n()
  const router = useRouter()
  const route = useRoute()

  const currentLang = computed(() => route.params.lang || LOCALE_TO_URL[locale.value] || 'en')

  const langPath = (path) => {
    return `/${currentLang.value}${path}`.replace(/\/\/+/g, '/')
  }

  const toggleLanguage = () => {
    const newLocale = locale.value === 'en' ? 'ge' : 'en'
    const newLang = LOCALE_TO_URL[newLocale]
    locale.value = newLocale
    localStorage.setItem('lang', newLocale)
    router.push({
      ...route,
      params: { ...route.params, lang: newLang }
    })
  }

  return { toggleLanguage, locale, currentLang, langPath }
}
