
export function toMtavruli(str) {
    if (!str) return ''
    return Array.from(str).map(ch => {
        const cp = ch.codePointAt(0)

        if (cp >= 0x10D0 && cp <= 0x10F6) {
            return String.fromCodePoint(cp + 0x0BC0)
        }
        return ch
    }).join('')
}
