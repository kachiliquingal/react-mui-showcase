import React from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Stack,
  Alert,
  Avatar,
  Chip
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export default function MaterialUIDemo() {
  return (
    <Box sx={{ flexGrow: 1, p: 4, backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      
      <Typography variant="h4" component="h1" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
        Material UI Showcase
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        This layout is fully responsive using MUI Grid System (no CSS media queries).
      </Alert>

      <Grid container spacing={3}>
        
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', boxShadow: 3, display: 'flex', flexDirection: 'column' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>M</Avatar>
                <Typography variant="h5">Why Material UI?</Typography>
              </Box>
              
              <Typography variant="body1" color="text.secondary">
                MUI provides a robust, customizable, and accessible library.
                It enables us to build our own design system faster.
              </Typography>
              
              <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                <Button variant="contained" endIcon={<SendIcon />}>
                  Get Started
                </Button>
                <Chip label="v5.0.0" color="success" variant="outlined" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
            <Box 
              sx={{ 
                height: '100%', 
                p: 3, 
                borderRadius: 2, 
                bgcolor: '#1e1e1e',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <Typography variant="h6" sx={{ borderBottom: '2px solid #90caf9', pb: 1, mb: 2, width: 'fit-content' }}>
                The Power of "SX" Prop
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                I am a Box component. My styles (padding, color, flex) 
                are defined directly in the JS code using the 'sx' prop.
                No external CSS files needed!
              </Typography>
            </Box>
        </Grid>

      </Grid>
    </Box>
  );
}