import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  FormControlLabel,      
  Grid,
  Link,
  TextField,
  Typography,
  CssBaseline,
  Avatar,
  Paper,
  Stack,
  CircularProgress
} from '@mui/material';
import {
  LockOutlined as LockOutlinedIcon,
  Google as GoogleIcon,
  Apple as AppleIcon,
  Facebook as FacebookIcon,
  GitHub as GitHubIcon
} from '@mui/icons-material';
import { createTheme, ThemeProvider, alpha } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

// Premium Animation Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#3f2b96',
      light: '#a8c0ff',
    },
    secondary: {
      main: '#ff8e8e',
    },
    background: {
      default: '#f9f5ff',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Cormorant Garamond", "Georgia", serif',
    h5: {
      fontWeight: 700,
      letterSpacing: '1px',
    },
    body1: {
      fontFamily: '"Montserrat", sans-serif',
    },
  },
});

const SignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [particlesInit, setParticlesInit] = useState(null);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false,
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(8, 'Minimum 8 characters').required('Required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
    },
  });

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}`);
  };

  const initParticles = async (engine) => {
    await loadFull(engine);
    setParticlesInit(true);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #f9f5ff 0%, #e4d8ff 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {particlesInit && (
          <Particles
            id="tsparticles"
            init={initParticles}
            options={{
              particles: {
                number: {
                  value: 30,
                  density: {
                    enable: true,
                    value_area: 800,
                  },
                },
                color: {
                  value: alpha(theme.palette.primary.main, 0.6),
                },
                shape: {
                  type: 'circle',
                },
                opacity: {
                  value: 0.5,
                  random: true,
                },
                size: {
                  value: 3,
                  random: true,
                },
                line_linked: {
                  enable: true,
                  distance: 150,
                  color: alpha(theme.palette.primary.main, 0.3),
                  opacity: 0.4,
                  width: 1,
                },
                move: {
                  enable: true,
                  speed: 1,
                  direction: 'none',
                  random: true,
                  straight: false,
                  out_mode: 'out',
                  bounce: false,
                },
              },
              interactivity: {
                detect_on: 'canvas',
                events: {
                  onhover: {
                    enable: true,
                    mode: 'grab',
                  },
                },
              },
            }}
          />
        )}

        <Container component="main" maxWidth="xs">
          <CssBaseline />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
          >
            <Paper
              elevation={8}
              sx={{
                p: 4,
                borderRadius: '24px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 20px 50px rgba(63, 43, 150, 0.1)',
                position: 'relative',
                overflow: 'hidden',
                '&:before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '6px',
                  background: 'linear-gradient(90deg, #3f2b96, #ff8e8e)',
                },
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Avatar
                    sx={{
                      m: 2,
                      bgcolor: 'primary.main',
                      width: 80,
                      height: 80,
                      boxShadow: '0 8px 24px rgba(63, 43, 150, 0.2)',
                    }}
                  >
                    <LockOutlinedIcon fontSize="large" />
                  </Avatar>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Typography
                    component="h1"
                    variant="h5"
                    sx={{
                      mb: 3,
                      background: 'linear-gradient(90deg, #3f2b96, #ff8e8e)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Welcome Back
                  </Typography>
                </motion.div>

                <Stack direction="row" spacing={2} sx={{ width: '100%', mt: 2 }}>
                  {['google', 'apple'].map((provider) => (
                    <motion.div
                      key={provider}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ width: '100%' }}
                    >
                      <Button
                        variant="outlined"
                        startIcon={
                          provider === 'google' ? <GoogleIcon /> : <AppleIcon />
                        }
                        onClick={() => handleSocialLogin(provider)}
                        onMouseEnter={() => setHovered(provider)}
                        onMouseLeave={() => setHovered(null)}
                        sx={{
                          width: '100%',
                          py: 1.5,
                          borderColor:
                            hovered === provider
                              ? 'primary.main'
                              : alpha(theme.palette.primary.main, 0.2),
                          backgroundColor:
                            hovered === provider
                              ? alpha(theme.palette.primary.main, 0.04)
                              : 'transparent',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {provider.charAt(0).toUpperCase() + provider.slice(1)}
                      </Button>
                    </motion.div>
                  ))}
                </Stack>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.6 }}
                  style={{ width: '100%' }}
                >
                  <Divider
                    sx={{
                      my: 4,
                      '&:before, &:after': {
                        borderColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    or
                  </Divider>
                </motion.div>

                <Box
                  component="form"
                  onSubmit={formik.handleSubmit}
                  sx={{ width: '100%' }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="email"
                      label="Email Address"
                      name="email"
                      autoComplete="email"
                      autoFocus
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      error={formik.touched.email && Boolean(formik.errors.email)}
                      helperText={formik.touched.email && formik.errors.email}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            borderColor: alpha(theme.palette.primary.main, 0.3),
                          },
                          '&:hover fieldset': {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      name="password"
                      label="Password"
                      type="password"
                      id="password"
                      autoComplete="current-password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.password && Boolean(formik.errors.password)
                      }
                      helperText={
                        formik.touched.password && formik.errors.password
                      }
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            borderColor: alpha(theme.palette.primary.main, 0.3),
                          },
                          '&:hover fieldset': {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mt: 1,
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="remember"
                          color="primary"
                          checked={formik.values.remember}
                          onChange={formik.handleChange}
                          sx={{
                            '&.Mui-checked': {
                              color: 'primary.main',
                            },
                          }}
                        />
                      }
                      label="Remember me"
                    />
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link
                        href="#"
                        variant="body2"
                        sx={{
                          textDecoration: 'none',
                          color: 'text.secondary',
                          '&:hover': {
                            color: 'primary.main',
                          },
                        }}
                      >
                        Forgot password?
                      </Link>
                    </motion.div>
                  </Box>

                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    style={{ width: '100%' }}
                  >
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      disabled={isLoading}
                      sx={{
                        mt: 3,
                        mb: 2,
                        py: 1.5,
                        borderRadius: '12px',
                        background: 'linear-gradient(90deg, #3f2b96, #a8c0ff)',
                        boxShadow: '0 4px 15px rgba(63, 43, 150, 0.3)',
                        '&:hover': {
                          background: 'linear-gradient(90deg, #a8c0ff, #3f2b96)',
                        },
                      }}
                    >
                      {isLoading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          Sign In
                        </motion.span>
                      )}
                    </Button>
                  </motion.div>

                  <Grid container justifyContent="center">
                    <Grid item>
                      <Typography variant="body2" sx={{ display: 'inline' }}>
                        Don't have an account?{' '}
                      </Typography>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        style={{ display: 'inline-block' }}
                      >
                        <Link
                          href="#"
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: 'primary.main',
                            textDecoration: 'none',
                          }}
                        >
                          Sign up
                        </Link>
                      </motion.div>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default SignIn;