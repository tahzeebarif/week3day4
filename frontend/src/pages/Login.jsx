import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, TextField, Button, Typography,
  Divider, Alert, CircularProgress, useTheme,
} from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import gsap from 'gsap';

export default function Login() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();

  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const logoRef = useRef(null);
  const fieldsRef = useRef([]);
  const btnRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 }
    )
    .fromTo(logoRef.current,
      { opacity: 0, y: -30, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' },
      '-=0.3'
    )
    .fromTo(cardRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(fieldsRef.current.filter(Boolean),
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      '-=0.2'
    )
    .fromTo(btnRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.4)' },
      '-=0.1'
    );

    gsap.to('.login-orb-1', { x: 30, y: -20, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('.login-orb-2', { x: -20, y: 30, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

 
    gsap.fromTo(btnRef.current, { scale: 0.96 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });

    try {
      if (tab === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
      gsap.to(cardRef.current, {
        opacity: 0, scale: 1.05, duration: 0.3, ease: 'power2.in',
        onComplete: () => navigate('/'),
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
      gsap.fromTo(cardRef.current,
        { x: -8 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' }
      );
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      ref={containerRef}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isDark
          ? 'radial-gradient(ellipse at 20% 50%, rgba(124,92,252,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(252,92,125,0.1) 0%, transparent 50%), #0A0A0F'
          : 'radial-gradient(ellipse at 20% 50%, rgba(124,92,252,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(252,92,125,0.06) 0%, transparent 50%), #F4F3FF',
        position: 'relative',
        overflow: 'hidden',
        p: 2,
      }}
    >
      {/* Decorative orbs */}
      <Box className="login-orb-1" sx={{
        position: 'absolute', width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,92,252,0.15) 0%, transparent 70%)',
        top: '10%', left: '5%', pointerEvents: 'none',
      }} />
      <Box className="login-orb-2" sx={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(252,92,125,0.1) 0%, transparent 70%)',
        bottom: '5%', right: '5%', pointerEvents: 'none',
      }} />

      <Box sx={{ width: '100%', maxWidth: 420, zIndex: 1 }}>
        {/* Logo */}
        <Box ref={logoRef} sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 56, height: 56, borderRadius: '16px',
            background: 'linear-gradient(135deg, #7C5CFC, #FC5C7D)',
            mb: 2, boxShadow: '0 8px 32px rgba(124,92,252,0.4)',
          }}>
            <Typography sx={{ color: '#fff', fontFamily: 'Syne', fontWeight: 800, fontSize: 24 }}>P</Typography>
          </Box>
          <Typography variant="h4" sx={{
            fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.03em',
            background: 'linear-gradient(90deg, #7C5CFC, #FC5C7D)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Portal
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: 14, mt: 0.5 }}>
            Team & Project Management
          </Typography>
        </Box>

        <Card ref={cardRef} sx={{ p: 4, borderRadius: '20px' }}>
          {/* Tab switcher */}
          <Box sx={{
            display: 'flex', background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(124,92,252,0.06)',
            borderRadius: '10px', p: 0.5, mb: 3,
          }}>
            {['login', 'register'].map((t) => (
              <Button
                key={t}
                onClick={() => { setTab(t); setError(''); }}
                fullWidth
                sx={{
                  borderRadius: '8px', py: 1,
                  background: tab === t ? 'linear-gradient(135deg, #7C5CFC, #9B7FFF)' : 'transparent',
                  color: tab === t ? '#fff' : theme.palette.text.secondary,
                  '&:hover': { background: tab === t ? 'linear-gradient(135deg, #7C5CFC, #9B7FFF)' : 'rgba(124,92,252,0.08)' },
                  transition: 'all 0.3s ease',
                }}
              >
                {t === 'login' ? 'Sign In' : 'Register'}
              </Button>
            ))}
          </Box>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {tab === 'register' && (
              <TextField
                ref={(el) => (fieldsRef.current[0] = el)}
                label="Full Name" value={form.name} fullWidth
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoComplete="off"
                required={tab === 'register'}
              />
            )}
            <TextField
              ref={(el) => (fieldsRef.current[1] = el)}
              label="Email" type="email" value={form.email} fullWidth
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="off"
              required
            />
            <TextField
              ref={(el) => (fieldsRef.current[2] = el)}
              label="Password" type="password" value={form.password} fullWidth
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="off"
              required
            />

            {error && <Alert severity="error" sx={{ borderRadius: '10px' }}>{error}</Alert>}

            <Button
              ref={btnRef}
              type="submit" variant="contained" fullWidth
              disabled={loading}
              sx={{
                py: 1.5, fontSize: 15, mt: 1,
                background: 'linear-gradient(135deg, #7C5CFC, #9B7FFF)',
                boxShadow: '0 4px 20px rgba(124,92,252,0.4)',
                '&:hover': { boxShadow: '0 6px 28px rgba(124,92,252,0.5)', transform: 'translateY(-1px)' },
                transition: 'all 0.2s ease',
              }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : (tab === 'login' ? 'Sign In' : 'Create Account')}
            </Button>
          </Box>

          <Divider sx={{ my: 2.5 }}>
            <Typography sx={{ fontSize: 12, color: theme.palette.text.secondary }}>
              Demo credentials
            </Typography>
          </Divider>
          <Typography sx={{ textAlign: 'center', fontSize: 13, color: theme.palette.text.secondary }}>
            admin@portal.com / password123
          </Typography>
        </Card>
      </Box>
    </Box>
  );
}
