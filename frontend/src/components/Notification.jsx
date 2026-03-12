import { useEffect, useRef } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { notificationEnter } from './animations/gsapUtils';

export default function Notification({ message, type = 'success', onDone }) {
  const ref = useRef(null);
  const theme = useTheme();

  useEffect(() => {
    if (!ref.current) return;
    const tl = notificationEnter(ref.current);
    tl.eventCallback('onComplete', () => onDone?.());
  }, []);

  const colors = {
    success: { bg: theme.palette.mode === 'dark' ? '#1a2e1a' : '#e8f5e9', border: '#5CFC9A', icon: '#5CFC9A' },
    error: { bg: theme.palette.mode === 'dark' ? '#2e1a1a' : '#fdeaea', border: '#FC5C5C', icon: '#FC5C5C' },
  };
  const c = colors[type] || colors.success;

  return (
    <Box
      ref={ref}
      sx={{
        position: 'fixed', top: 80, right: 24, zIndex: 9999,
        background: c.bg,
        border: `1px solid ${c.border}`,
        borderRadius: '12px',
        px: 2.5, py: 1.5,
        display: 'flex', alignItems: 'center', gap: 1.5,
        boxShadow: `0 8px 32px rgba(0,0,0,0.2)`,
        minWidth: 240,
      }}
    >
      {type === 'success'
        ? <CheckCircleIcon sx={{ color: c.icon, fontSize: 20 }} />
        : <ErrorIcon sx={{ color: c.icon, fontSize: 20 }} />
      }
      <Typography sx={{ fontFamily: 'DM Sans', fontWeight: 500, fontSize: 14 }}>
        {message}
      </Typography>
    </Box>
  );
}
