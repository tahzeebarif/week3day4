import { useState, useEffect, useRef } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Chip,
  LinearProgress, useTheme, Avatar, AvatarGroup,
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import GroupIcon from '@mui/icons-material/Group';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import gsap from 'gsap';
import { projectsAPI, membersAPI } from '../services/api';
import { staggerIn, floatAnimation, countUp, fadeInUp } from '../components/animations/gsapUtils';
import { useAuth } from '../hooks/useAuth';

const StatCard = ({ icon, label, value, color, index }) => {
  const ref = useRef(null);
  const valueRef = useRef(null);
  const theme = useTheme();

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current,
      { opacity: 0, y: 40, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)', delay: index * 0.1 }
    );
    setTimeout(() => {
      if (valueRef.current) countUp(valueRef.current, value, 1.2);
    }, index * 100 + 200);
  }, [value]);

  return (
    <Card
      ref={ref}
      sx={{
        cursor: 'default',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 12px 40px ${color}30` },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{
            width: 48, height: 48, borderRadius: '12px',
            background: `${color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {icon}
          </Box>
          <Chip
            size="small" label="+12%"
            icon={<TrendingUpIcon sx={{ fontSize: '14px !important', color: `${color} !important` }} />}
            sx={{ background: `${color}15`, color, borderRadius: '8px', fontSize: 11 }}
          />
        </Box>
        <Typography ref={valueRef} variant="h3" sx={{ fontFamily: 'Syne', fontWeight: 800, mb: 0.5 }}>
          0
        </Typography>
        <Typography sx={{ color: theme.palette.text.secondary, fontSize: 14 }}>{label}</Typography>
      </CardContent>
    </Card>
  );
};

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const heroRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroSubRef = useRef(null);
  const heroOrb1Ref = useRef(null);
  const heroOrb2Ref = useRef(null);
  const recentRef = useRef(null);

  useEffect(() => {
    Promise.all([projectsAPI.getAll(), membersAPI.getAll()])
      .then(([pRes, mRes]) => {
        setProjects(pRes.data);
        setMembers(mRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    // Hero animations
    const tl = gsap.timeline();
    tl.fromTo(heroRef.current,
      { opacity: 0 }, { opacity: 1, duration: 0.5 }
    )
    .fromTo(heroTitleRef.current,
      { opacity: 0, y: 50, skewY: 3 },
      { opacity: 1, y: 0, skewY: 0, duration: 0.9, ease: 'power4.out' },
      '-=0.2'
    )
    .fromTo(heroSubRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.5'
    );

    // Floating orbs
    floatAnimation(heroOrb1Ref.current);
    gsap.to(heroOrb2Ref.current, {
      y: 15, x: -10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1
    });

    // SVG path animation
    const paths = document.querySelectorAll('.hero-svg-path');
    paths.forEach((path, i) => {
      const length = path.getTotalLength?.() || 200;
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0, duration: 1.5, ease: 'power2.out', delay: 0.5 + i * 0.3
      });
    });
  }, []);

  useEffect(() => {
    if (!loading && recentRef.current) {
      const cards = recentRef.current.querySelectorAll('.recent-card');
      staggerIn(cards, { delay: 0.3 });
    }
  }, [loading]);

  const activeProjects = projects.filter(p => p.status === 'active').length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;

  const stats = [
    { icon: <FolderIcon sx={{ color: '#7C5CFC' }} />, label: 'Total Projects', value: projects.length, color: '#7C5CFC' },
    { icon: <GroupIcon sx={{ color: '#FC5C7D' }} />, label: 'Team Members', value: members.length, color: '#FC5C7D' },
    { icon: <TrendingUpIcon sx={{ color: '#FCC85C' }} />, label: 'Active Projects', value: activeProjects, color: '#FCC85C' },
    { icon: <CheckCircleIcon sx={{ color: '#5CFC9A' }} />, label: 'Completed', value: completedProjects, color: '#5CFC9A' },
  ];

  return (
    <Box sx={{ p: 3, pt: 0 }}>
      {/* Hero Section */}
      <Box
        ref={heroRef}
        sx={{
          position: 'relative', borderRadius: '24px', overflow: 'hidden', mb: 4,
          background: isDark
            ? 'linear-gradient(135deg, #16161F 0%, #1a1025 50%, #16161F 100%)'
            : 'linear-gradient(135deg, #FFFFFF 0%, #F0ECFF 50%, #FFFFFF 100%)',
          border: `1px solid ${isDark ? 'rgba(124,92,252,0.15)' : 'rgba(124,92,252,0.12)'}`,
          p: { xs: 4, md: 6 }, pt: { xs: 5, md: 7 },
          minHeight: 280,
        }}
      >
        {/* Background orbs */}
        <Box ref={heroOrb1Ref} sx={{
          position: 'absolute', width: 350, height: 350, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,92,252,0.2) 0%, transparent 70%)',
          top: '-80px', right: '-40px', pointerEvents: 'none',
        }} />
        <Box ref={heroOrb2Ref} sx={{
          position: 'absolute', width: 200, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(252,92,125,0.15) 0%, transparent 70%)',
          bottom: '-50px', left: '15%', pointerEvents: 'none',
        }} />

        {/* SVG decorative */}
        <Box sx={{ position: 'absolute', top: 20, right: 80, opacity: 0.4, display: { xs: 'none', md: 'block' } }}>
          <svg width="120" height="80" fill="none">
            <path className="hero-svg-path" d="M10 40 Q60 10 110 40" stroke="#7C5CFC" strokeWidth="2" fill="none" />
            <path className="hero-svg-path" d="M10 55 Q60 25 110 55" stroke="#FC5C7D" strokeWidth="1.5" fill="none" />
          </svg>
        </Box>

        {/* Dot grid */}
        <Box sx={{
          position: 'absolute', inset: 0, opacity: 0.03,
          backgroundImage: 'radial-gradient(circle, #7C5CFC 1px, transparent 1px)',
          backgroundSize: '28px 28px', pointerEvents: 'none',
        }} />

        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 600 }}>
          <Chip
            label={`👋 Welcome back`}
            sx={{
              background: 'rgba(124,92,252,0.15)', color: '#9B7FFF',
              fontFamily: 'Syne', fontWeight: 600, mb: 2, borderRadius: '8px',
              border: '1px solid rgba(124,92,252,0.25)',
            }}
          />
          <Typography
            ref={heroTitleRef}
            variant="h2"
            sx={{
              fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.04em',
              lineHeight: 1.1, mb: 2,
              background: 'linear-gradient(135deg, #7C5CFC 0%, #FC5C7D 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}
          >
            {user?.name?.split(' ')[0]}'s<br />
            Command Center
          </Typography>
          <Typography
            ref={heroSubRef}
            sx={{ color: theme.palette.text.secondary, fontSize: 16, maxWidth: 420, lineHeight: 1.6 }}
          >
            Track your team's progress, manage projects, and keep everything moving forward.
          </Typography>
        </Box>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, i) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <StatCard {...stat} index={i} />
          </Grid>
        ))}
      </Grid>

      {/* Recent Projects */}
      <Box ref={recentRef}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontFamily: 'Syne', fontWeight: 700 }}>Recent Projects</Typography>
        </Box>
        {loading ? (
          <LinearProgress sx={{ borderRadius: 4 }} />
        ) : (
          <Grid container spacing={3}>
            {projects.slice(0, 3).map((project) => (
              <Grid item xs={12} md={4} key={project.id}>
                <Card className="recent-card" sx={{
                  p: 2.5,
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'translateY(-3px)' },
                }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>
                      {project.title}
                    </Typography>
                    <Chip
                      size="small" label={project.status}
                      sx={{
                        background: project.status === 'active' ? 'rgba(92,252,154,0.15)' : 'rgba(124,92,252,0.15)',
                        color: project.status === 'active' ? '#5CFC9A' : '#9B7FFF',
                        borderRadius: '6px', fontSize: 11, fontWeight: 600,
                      }}
                    />
                  </Box>
                  <Typography sx={{ color: theme.palette.text.secondary, fontSize: 13, mb: 2, lineHeight: 1.5 }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {project.techStack?.slice(0, 3).map((tech) => (
                      <Chip
                        key={tech} label={tech} size="small"
                        sx={{
                          background: 'rgba(124,92,252,0.08)',
                          color: theme.palette.primary.main,
                          borderRadius: '6px', fontSize: 11,
                        }}
                      />
                    ))}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Team Members Section */}
      {members.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" sx={{ fontFamily: 'Syne', fontWeight: 700, mb: 2 }}>Team</Typography>
          <Card sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <AvatarGroup max={8}>
                {members.map((m) => (
                  <Avatar
                    key={m.id}
                    sx={{
                      background: `hsl(${m.name.charCodeAt(0) * 5 % 360}, 60%, 50%)`,
                      fontFamily: 'Syne', fontWeight: 700, fontSize: 14,
                      width: 40, height: 40,
                    }}
                  >
                    {m.avatar}
                  </Avatar>
                ))}
              </AvatarGroup>
              <Box>
                <Typography sx={{ fontFamily: 'Syne', fontWeight: 600 }}>
                  {members.length} team members
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary, fontSize: 13 }}>
                  {members.map(m => m.name.split(' ')[0]).join(', ')}
                </Typography>
              </Box>
            </Box>
          </Card>
        </Box>
      )}
    </Box>
  );
}
