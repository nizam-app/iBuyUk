import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'
import { colors, fonts } from './tokens'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#e8f4e8' },
          100: { value: '#c8e6c8' },
          500: { value: colors.primaryContainer },
          600: { value: colors.primary },
          700: { value: colors.primaryHover },
        },
        navy: {
          500: { value: colors.secondary },
          700: { value: colors.secondaryDark },
        },
        green: {
          500: { value: colors.primary },
          600: { value: colors.primaryHover },
        },
        surface: {
          DEFAULT: { value: colors.surface },
          low: { value: colors.surfaceContainerLow },
          container: { value: colors.surfaceContainer },
        },
      },
      fonts: {
        heading: { value: fonts.heading },
        body: { value: fonts.body },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: colors.background },
        fg: { value: colors.onSurface },
        muted: { value: '#666666' },
        border: { value: colors.outlineVariant },
        primary: { value: colors.primary },
        primaryFg: { value: colors.onPrimary },
        secondary: { value: colors.secondary },
        secondaryFg: { value: colors.onSecondary },
      },
    },
  },
  globalCss: {
    body: {
      bg: 'bg',
      color: 'fg',
      fontFamily: 'body',
    },
    '.material-symbols-outlined': {
      fontVariationSettings: `'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
    },
  },
})

export const system = createSystem(defaultConfig, config)
