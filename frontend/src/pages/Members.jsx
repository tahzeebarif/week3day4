import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box, Typography, Button, Card, Avatar, Chip,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Select, InputLabel, FormControl,
  IconButton, Tooltip, LinearProgress, OutlinedInput,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, useTheme, Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import gsap from 'gsap';
import { membersAPI, projectsAPI } from '../services/api';
import { staggerIn, dialogEnter, fadeInUp } from '../components/animations/gsapUtils';
import Notification from '../components/Notification';

const EMPTY_FORM = { name: '', role: '', email: '', skills: '', projectIds: [] };

const AVATAR_COLORS = [
  'linear-gradient(135deg, #7C5CFC, #9B7FFF)',
  'linear-gradient(135deg, #FC5C7D, #FF7A9A)',
  'linear-gradient(135deg, #FCC85C, #FFD780)',
  'linear-gradient(135deg, #5CFC9A, #80FFB8)',
  'linear-gradient(135deg, #5CB8FC, #80D4FF)',
];

export default function Members() {
  const [members, setMembers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const dialogRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      const [mRes, pRes] = await Promise.all([membersAPI.getAll(), projectsAPI.getAll()]);
      setMembers(mRes.data);
      setProjects(pRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, []);

  useEffect(() => {
    if (!loading) {
      fadeInUp(headerRef.current);
      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll('.member-item');
        staggerIn(items, { delay: 0.1 });
      }
    }
  }, [loading, viewMode]);

  const openDialog = (member = null) => {
    setEditingMember(member);
    setForm(member
      ? { ...member, skills: member.skills?.join(', ') || '' }
      : EMPTY_FORM
    );
    setDialogOpen(true);
    setTimeout(() => {
      if (dialogRef.current) dialogEnter(dialogRef.current);
    }, 50);
  };

  const closeDialog = () => {
    gsap.to(dialogRef.current, {
      opacity: 0, scale: 0.95, duration: 0.2,
      onComplete: () => setDialogOpen(false),
    });
  };

  const handleSave = async () => {
    if (!form.name || !form.role || !form.email) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      };
      if (editingMember) {
        await membersAPI.update(editingMember.id, payload);
        setNotification({ message: `${form.name} updated!`, type: 'success' });
      } else {
        const res = await membersAPI.create(payload);
        setNotification({ message: `${form.name} added to the team!`, type: 'success' });
      }
      setDialogOpen(false);
      fetchData();
    } catch {
      setNotification({ message: 'Failed to save member', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (member) => {
    const el = document.getElementById(`member-${member.id}`);
    if (el) {
      await gsap.to(el, { opacity: 0, scale: 0.85, y: -15, duration: 0.3, ease: 'power2.in' });
    }
    try {
      await membersAPI.delete(member.id);
      setNotification({ message: `${member.name} removed`, type: 'success' });
      fetchData();
    } catch {
      setNotification({ message: 'Failed to delete member', type: 'error' });
    }
  };

  const getAvatarColor = (name) =>
    AVATAR_COLORS[name?.charCodeAt(0) % AVATAR_COLORS.length] || AVATAR_COLORS[0];

  return (
    <Box sx={{ p: 3, pt: 0 }}>
      {notification && (
        <Notification message={notification.message} type={notification.type} onDone={() => setNotification(null)} />
      )}

      {/* Header */}
      <Box ref={headerRef} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
        <Box>
          <Typography variant="h3" sx={{ fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.03em', mb: 0.5 }}>
            Team Members
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary }}>
            {members.length} people on the team
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Box sx={{
            display: 'flex', background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(124,92,252,0.06)',
            borderRadius: '10px', p: 0.5,
          }}>
            {['grid', 'table'].map((mode) => (
              <Button
                key={mode}
                onClick={() => setViewMode(mode)}
                size="small"
                sx={{
                  minWidth: 60, borderRadius: '7px', py: 0.5,
                  background: viewMode === mode ? 'rgba(124,92,252,0.2)' : 'transparent',
                  color: viewMode === mode ? '#9B7FFF' : theme.palette.text.secondary,
                  fontSize: 12, textTransform: 'capitalize',
                  '&:hover': { background: 'rgba(124,92,252,0.1)' },
                }}
              >
                {mode}
              </Button>
            ))}
          </Box>
          <Button
            variant="contained" startIcon={<PersonAddIcon />}
            onClick={() => openDialog()}
            sx={{ background: 'linear-gradient(135deg, #FC5C7D, #FF7A9A)', boxShadow: '0 4px 20px rgba(252,92,125,0.35)' }}
          >
            Add Member
          </Button>
        </Box>
      </Box>

      {loading ? (
        <LinearProgress sx={{ borderRadius: 4 }} />
      ) : viewMode === 'grid' ? (
        <Grid container spacing={3} ref={gridRef}>
          {members.map((member) => (
            <Grid item xs={12} sm={6} md={4} key={member.id}>
              <Card
                className="member-item"
                id={`member-${member.id}`}
                sx={{
                  p: 3, textAlign: 'center',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 16px 48px rgba(252,92,125,0.15)' },
                }}
              >
                <Avatar sx={{
                  width: 64, height: 64, mx: 'auto', mb: 2,
                  background: getAvatarColor(member.name),
                  fontFamily: 'Syne', fontWeight: 800, fontSize: 22,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                }}>
                  {member.avatar}
                </Avatar>
                <Typography variant="h6" sx={{ fontFamily: 'Syne', fontWeight: 700, mb: 0.5, fontSize: 16 }}>
                  {member.name}
                </Typography>
                <Chip
                  size="small" label={member.role}
                  sx={{
                    background: 'rgba(252,92,125,0.12)', color: '#FF7A9A',
                    fontWeight: 600, borderRadius: '8px', mb: 2, fontSize: 11,
                  }}
                />
                <Typography sx={{ color: theme.palette.text.secondary, fontSize: 12, mb: 2 }}>
                  {member.email}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, justifyContent: 'center', mb: 2 }}>
                  {member.skills?.slice(0, 3).map((skill) => (
                    <Chip
                      key={skill} label={skill} size="small"
                      sx={{
                        background: isDark ? 'rgba(124,92,252,0.1)' : 'rgba(124,92,252,0.08)',
                        color: theme.palette.primary.light, borderRadius: '6px', fontSize: 10,
                      }}
                    />
                  ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                  <IconButton size="small" onClick={() => openDialog(member)} sx={{ color: theme.palette.primary.light }}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleDelete(member)} sx={{ color: 'error.main' }}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <TableContainer component={Paper} ref={gridRef} sx={{
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(124,92,252,0.1)' : 'rgba(124,92,252,0.12)'}`,
          boxShadow: 'none',
          background: isDark ? '#111118' : '#fff',
        }}>
          <Table>
            <TableHead>
              <TableRow sx={{ '& th': { fontFamily: 'Syne', fontWeight: 700, fontSize: 13, color: theme.palette.text.secondary, borderBottom: `1px solid ${isDark ? 'rgba(124,92,252,0.1)' : 'rgba(124,92,252,0.12)'}` } }}>
                <TableCell>Member</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Skills</TableCell>
                <TableCell>Email</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {members.map((member, i) => (
                <TableRow
                  key={member.id}
                  className="member-item"
                  id={`member-${member.id}`}
                  sx={{
                    '&:last-child td': { border: 0 },
                    '& td': { borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}` },
                    '&:hover': { background: isDark ? 'rgba(124,92,252,0.04)' : 'rgba(124,92,252,0.02)' },
                    transition: 'background 0.2s',
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{
                        width: 36, height: 36,
                        background: getAvatarColor(member.name),
                        fontFamily: 'Syne', fontWeight: 700, fontSize: 13,
                      }}>{member.avatar}</Avatar>
                      <Typography sx={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 14 }}>{member.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip size="small" label={member.role}
                      sx={{ background: 'rgba(252,92,125,0.1)', color: '#FF7A9A', borderRadius: '6px', fontSize: 11 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {member.skills?.slice(0, 2).map(s => (
                        <Chip key={s} label={s} size="small"
                          sx={{ background: 'rgba(124,92,252,0.08)', color: theme.palette.primary.light, borderRadius: '6px', fontSize: 10 }}
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: theme.palette.text.secondary, fontSize: 13 }}>{member.email}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => openDialog(member)} sx={{ color: theme.palette.primary.light }}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(member)} sx={{ color: 'error.main' }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={closeDialog} maxWidth="sm" fullWidth>
        <Box ref={dialogRef}>
          <DialogTitle sx={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 20, pb: 1 }}>
            {editingMember ? 'Edit Member' : 'Add Team Member'}
          </DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: '16px !important' }}>
            <TextField label="Full Name" value={form.name} fullWidth
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <TextField label="Role / Title" value={form.role} fullWidth
              placeholder="Frontend Developer"
              onChange={(e) => setForm({ ...form, role: e.target.value })} />
            <TextField label="Email" type="email" value={form.email} fullWidth
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <TextField label="Skills (comma separated)" value={form.skills} fullWidth
              placeholder="React, TypeScript, CSS"
              onChange={(e) => setForm({ ...form, skills: e.target.value })} />
            <FormControl fullWidth>
              <InputLabel>Assign to Projects</InputLabel>
              <Select
                multiple value={form.projectIds}
                onChange={(e) => setForm({ ...form, projectIds: e.target.value })}
                input={<OutlinedInput label="Assign to Projects" />}
                renderValue={(selected) =>
                  projects.filter(p => selected.includes(p.id)).map(p => p.title).join(', ')
                }
              >
                {projects.map((p) => (
                  <MenuItem key={p.id} value={p.id}>{p.title}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
            <Button onClick={closeDialog} sx={{ color: theme.palette.text.secondary }}>Cancel</Button>
            <Button
              variant="contained" onClick={handleSave}
              disabled={saving || !form.name || !form.role || !form.email}
              sx={{ background: 'linear-gradient(135deg, #FC5C7D, #FF7A9A)', minWidth: 100 }}
            >
              {saving ? 'Saving...' : (editingMember ? 'Update' : 'Add Member')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
