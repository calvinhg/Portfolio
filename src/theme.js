import { createTheme } from '@mui/material/styles'

const font = '"Bricolage Grotesque", system-ui, sans-serif'

export default createTheme({
  colorSchemes: {
    light: { palette: { primary: { main: '#3a2fb5' }, background: { default: '#eef1ee' }, text: { primary: '#17152e', secondary: '#4d4b66' } } },
    dark: { palette: { primary: { main: '#b3acff' }, background: { default: '#14122a' }, text: { primary: '#eef1ee', secondary: '#b9b7d0' } } },
  },
  typography: {
    fontFamily: font,
    h1: { fontWeight: 800, fontSize: 'clamp(4rem, 18vw, 10rem)', lineHeight: 0.9, letterSpacing: '-0.04em' },
    h2: { fontWeight: 600, fontSize: '1.75rem' },
    h3: { fontWeight: 600, fontSize: '1.25rem' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 2 },
})
