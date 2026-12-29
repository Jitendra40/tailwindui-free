import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
  storageKey: 'tailui-color-scheme',
  initialValue: 'light',
})

const toggleDark = useToggle(isDark)

export function useAppTheme() {
  return {
    isDark,
    toggleDark,
  }
}
