import { createI18n } from 'vue-i18n'

// ВАЖНО: путь из src/i18n → src/assets/language
import en from '@/i18n/language/en.json'
import ge from '@/i18n/language/ge.json'

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',

    warnHtmlMessage: false,
    missingWarn: false,
    fallbackWarn: false,

    messages: { en, ge }
})

export default i18n
