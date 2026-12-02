import { ref, watch } from 'vue'

// Which "monkey" the visitor is today:
//  '1' = reacts before it thinks → short, scannable version (default)
//  '2' = thinks before it reacts → the full story
// The choice is written to <html data-abe="…"> so plain CSS can show/hide .abe-1 / .abe-2 content,
// and remembered in localStorage.
const KEY = 'abe'

function readStored() {
    try {
        return localStorage.getItem(KEY) === '2' ? '2' : '1'
    } catch {
        return '1'
    }
}

const abe = ref(readStored())

function apply(value) {
    document.documentElement.dataset.abe = value
}

apply(abe.value)

watch(abe, (value) => {
    apply(value)
    try {
        localStorage.setItem(KEY, value)
    } catch {
        /* private mode: keep it in memory only */
    }
})

export function useMonkey() {
    return {
        abe,
        setAbe: (value) => {
            abe.value = value
        },
    }
}
