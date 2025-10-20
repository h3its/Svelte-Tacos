import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'
import daisyui from 'daisyui'

export default {
  content: ['./src/**/*.{html,js,svelte}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Epilogue', 'Inter', 'ui-sans-serif', 'system-ui'], // 👈 Your new font
        // or mono / display if needed
      }
    },
  },
  plugins: [forms, typography, daisyui],
  daisyui: {
    themes: [
      {
        tacos: {
          ...require("daisyui/src/theming/themes")["luxury"],
          "fontFamily": "Epilogue, Inter, ui-sans-serif, system-ui" // 👈 Optional override (DaisyUI level)
        }
      }
    ]
  }
}