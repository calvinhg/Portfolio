import { Box, Button, Chip, Container, Link, Stack, Typography } from '@mui/material'
import { profile, projects, skills } from './data'

export default function App() {
  const links = [
    profile.email && ['Email', `mailto:${profile.email}`],
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
  ].filter(Boolean)

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 12 } }}>
      <Box component="header">
        <Typography variant="h1" color="primary">{profile.name}</Typography>
        <Typography sx={{ mt: 4, maxWidth: '32ch', fontSize: '1.5rem' }}>{profile.intro}</Typography>
        <Typography sx={{ mt: 4, maxWidth: '64ch' }}>{profile.text}</Typography>
        <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap" sx={{ mt: 4 }}>
          {links.map(([label, href]) => (
            <Button key={label} variant="outlined" href={href}>{label}</Button>
          ))}
        </Stack>
      </Box>

      <Box component="main" sx={{ mt: 12 }}>
        <Typography variant="h2" sx={{ mb: 2 }}>Work</Typography>
        {projects.map((p) => (
          <Box key={p.title} sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 2fr' }, gap: 2, py: 4, borderTop: 1, borderColor: 'divider' }}>
            <Box>
              <Typography variant="h3">
                {p.link ? <Link href={p.link}>{p.title}</Link> : p.title}
              </Typography>
              <Typography color="text.secondary">{p.where}</Typography>
            </Box>
            <Typography>{p.text}</Typography>
          </Box>
        ))}

        <Typography variant="h2" sx={{ mt: 8, mb: 3 }}>Tools I use</Typography>
        <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1}>
          {skills.map((s) => <Chip key={s} label={s} variant="outlined" />)}
        </Stack>
      </Box>
    </Container>
  )
}
