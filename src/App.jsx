import {
  AppBar, Toolbar, Typography, IconButton, CssBaseline,
  Drawer, Box, Container, Grid, Card, CardContent,
  Button, Modal, TextField, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper
} from '@mui/material'

import MenuIcon from '@mui/icons-material/Menu'
import CloudIcon from '@mui/icons-material/Cloud'
import StorageIcon from '@mui/icons-material/Storage'
import MemoryIcon from '@mui/icons-material/Memory'
import SecurityIcon from '@mui/icons-material/Security'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { useState } from 'react'

const theme = createTheme({
  palette: {
    primary: { main: '#FF9900' },
    secondary: { main: '#232F3E' }
  }
})

export default function App() {
  const [open, setOpen] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const stats = [
    { title: 'EC2 Instances', value: '12', icon: <CloudIcon /> },
    { title: 'S3 Buckets', value: '8', icon: <StorageIcon /> },
    { title: 'Active RAM (GB)', value: '64', icon: <MemoryIcon /> },
    { title: 'Security Groups', value: '5', icon: <SecurityIcon /> }
  ]

  const resources = [
    { id: 1, name: 'EC2-Prod', status: 'Running', region: 'ap-south-1' },
    { id: 2, name: 'S3-Backup', status: 'Active', region: 'us-east-1' }
  ]

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <IconButton color="inherit" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">AWS Cloud Admin Dashboard</Typography>
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <Typography variant="h6">AWS Services</Typography>
          <Button fullWidth sx={{ mt: 1 }}>EC2</Button>
          <Button fullWidth>S3</Button>
          <Button fullWidth>IAM</Button>
          <Button fullWidth>VPC</Button>
        </Box>
      </Drawer>

      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          {stats.map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{stat.title}</Typography>
                  <Typography variant="h4" color="primary">
                    {stat.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h5" sx={{ mt: 5 }}>Cloud Resources</Typography>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Resource</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Region</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {resources.map(r => (
                <TableRow key={r.id}>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>{r.status}</TableCell>
                  <TableCell>{r.region}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="h5" sx={{ mt: 5 }}>Admin Login</Typography>
        <Box sx={{ maxWidth: 400, mt: 2 }}>
          <TextField fullWidth label="AWS Admin Email" margin="normal" />
          <TextField fullWidth label="Password" type="password" margin="normal" />
          <Button variant="contained" fullWidth sx={{ mt: 2 }}>
            Login
          </Button>
        </Box>

        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 4 }}
          onClick={() => setShowModal(true)}
        >
          Launch Instance
        </Button>

        <Modal open={showModal} onClose={() => setShowModal(false)}>
          <Box sx={{ bgcolor: 'white', p: 3, width: 320, mx: 'auto', mt: '20%' }}>
            <Typography variant="h6">Instance Launch</Typography>
            <Typography sx={{ mt: 1 }}>
              EC2 Instance launched successfully.
            </Typography>
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => setShowModal(false)}
            >
              Close
            </Button>
          </Box>
        </Modal>
      </Container>
    </ThemeProvider>
  )
}
