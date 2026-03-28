import { createI18n } from 'vue-i18n'

import en from '@/i18n/language/en.json'
import ge from '@/i18n/language/ge.json'

const savedLocale = localStorage.getItem('lang') || 'en'

const i18n = createI18n({
    legacy: false,
    locale: savedLocale,
    fallbackLocale: 'en',

    warnHtmlMessage: false,
    missingWarn: false,
    fallbackWarn: false,

    messages: { en, ge }
})

export default i18n
