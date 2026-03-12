import { useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Avatar, Box, Tooltip, useTheme,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import GroupIcon from '@mui/icons-material/Group';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../hooks/useAuth';
import { slideInLeft } from './animations/gsapUtils';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: <DashboardIcon fontSize="small" /> },
  { label: 'Projects', path: '/projects', icon: <FolderIcon fontSize="small" /> },
  { label: 'Members', path: '/members', icon: <GroupIcon fontSize="small" /> },
];

export default function Navbar({ onThemeToggle, isDark }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const ref = useRef(null);

  useEffect(() => {
    slideInLeft(ref.current, { duration: 0.6 });
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar
      ref={ref}
      position="fixed"
      elevation={0}
      sx={{
        background: theme.palette.mode === 'dark'
          ? 'rgba(10,10,15,0.85)'
          : 'rgba(244,243,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        zIndex: 1200,
      }}
    >
      <Toolbar sx={{ gap: 1, minHeight: '64px !important' }}>
        {/* Logo */}
        <Box
          onClick={() => navigate('/')}
          sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            cursor: 'pointer', mr: 3,
          }}
        >
          <Box sx={{
            width: 32, height: 32, borderRadius: '8px',
            background: 'linear-gradient(135deg, #7C5CFC, #FC5C7D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Typography sx={{ color: '#fff', fontFamily: 'Syne', fontWeight: 800, fontSize: 14 }}>P</Typography>
          </Box>
          <Typography variant="h6" sx={{
            background: 'linear-gradient(90deg, #7C5CFC, #FC5C7D)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.02em',
          }}>
            Portal
          </Typography>
        </Box>

        {/* Nav items */}
        <Box sx={{ display: 'flex', gap: 0.5, flex: 1 }}>
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Button
                key={item.path}
                startIcon={item.icon}
                onClick={() => navigate(item.path)}
                sx={{
                  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
                  background: active ? 'rgba(124,92,252,0.1)' : 'transparent',
                  borderRadius: '8px',
                  px: 2,
                  '&:hover': { background: 'rgba(124,92,252,0.08)', color: theme.palette.primary.main },
                  transition: 'all 0.2s ease',
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        {/* Right side */}
        <Tooltip title={isDark ? 'Light mode' : 'Dark mode'}>
          <IconButton onClick={onThemeToggle} sx={{ color: theme.palette.text.secondary }}>
            {isDark ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>

        {user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{
              width: 34, height: 34, fontSize: 13, fontFamily: 'Syne', fontWeight: 700,
              background: 'linear-gradient(135deg, #7C5CFC, #FC5C7D)',
            }}>
              {user.name?.slice(0, 2).toUpperCase()}
            </Avatar>
            <Tooltip title="Logout">
              <IconButton onClick={handleLogout} size="small" sx={{ color: theme.palette.text.secondary }}>
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
