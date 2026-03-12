import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box, Grid, Card, CardContent, CardActions, Typography, Button,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Select, InputLabel, FormControl,
  IconButton, Tooltip, LinearProgress, OutlinedInput, useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import gsap from 'gsap';
import { projectsAPI, membersAPI } from '../services/api';
import { staggerIn, dialogEnter, fadeInUp } from '../components/animations/gsapUtils';
import Notification from '../components/Notification';

const EMPTY_FORM = { title: '', description: '', techStack: '', status: 'active', memberIds: [] };

const statusColors = {
  active: { bg: 'rgba(92,252,154,0.12)', color: '#5CFC9A' },
  completed: { bg: 'rgba(124,92,252,0.12)', color: '#9B7FFF' },
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  const [filter, setFilter] = useState('all');
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const dialogRef = useRef(null);
  const gridRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      const [pRes, mRes] = await Promise.all([projectsAPI.getAll(), membersAPI.getAll()]);
      setProjects(pRes.data);
      setMembers(mRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) {
      fadeInUp(headerRef.current);
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.project-card');
        staggerIn(cards, { delay: 0.2 });
      }
    }
  }, [loading]);

  const openDialog = (project = null) => {
    setEditingProject(project);
    setForm(project
      ? {
          ...project,
          techStack: project.techStack?.join(', ') || '',
          memberIds: project.memberIds?.map(m => m._id || m.id || m) || [],
        }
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
    if (!form.title || !form.description) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean),
      };
      if (editingProject) {
        await projectsAPI.update(editingProject._id || editingProject.id, payload);
        setNotification({ message: 'Project updated!', type: 'success' });
      } else {
        await projectsAPI.create(payload);
        setNotification({ message: 'Project created!', type: 'success' });
      }
      setDialogOpen(false);
      fetchData();
    } catch (e) {
      setNotification({ message: 'Failed to save project', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    const card = document.getElementById(`project-${project._id || project.id}`);
    if (card) {
      await gsap.to(card, { opacity: 0, scale: 0.9, y: -10, duration: 0.3, ease: 'power2.in' });
    }
    try {
      await projectsAPI.delete(project._id || project.id);
      setNotification({ message: 'Project deleted', type: 'success' });
      fetchData();
    } catch {
      setNotification({ message: 'Failed to delete', type: 'error' });
    }
  };

  const filtered = filter === 'all' ? projects : projects.filter(p => p.status === filter);

  return (
    <Box ref={pageRef} sx={{ p: { xs: 2, sm: 3 }, pt: 0 }}>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onDone={() => setNotification(null)}
        />
      )}

      {/* Header */}
      <Box
        ref={headerRef}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'flex-end' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.03em', mb: 0.5,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            }}
          >
            Projects
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary }}>
            {projects.length} total · {projects.filter(p => p.status === 'active').length} active
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => openDialog()}
          sx={{
            background: 'linear-gradient(135deg, #7C5CFC, #9B7FFF)',
            boxShadow: '0 4px 20px rgba(124,92,252,0.4)',
            whiteSpace: 'nowrap',
            alignSelf: { xs: 'flex-start', sm: 'auto' },
          }}
        >
          New Project
        </Button>
      </Box>

      {/* Filter chips */}
      <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
        {['all', 'active', 'completed'].map((f) => (
          <Chip
            key={f}
            label={f.charAt(0).toUpperCase() + f.slice(1)}
            onClick={() => setFilter(f)}
            sx={{
              cursor: 'pointer',
              background: filter === f ? 'rgba(124,92,252,0.2)' : 'rgba(124,92,252,0.06)',
              color: filter === f ? '#9B7FFF' : theme.palette.text.secondary,
              border: filter === f ? '1px solid rgba(124,92,252,0.4)' : '1px solid transparent',
              fontFamily: 'Syne', fontWeight: 600,
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </Box>

      {loading ? (
        <LinearProgress sx={{ borderRadius: 4 }} />
      ) : (
        <Grid container spacing={{ xs: 2, sm: 3 }} ref={gridRef}>
          {filtered.length === 0 ? (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <FolderOpenIcon sx={{ fontSize: 48, color: theme.palette.text.secondary, mb: 2 }} />
                <Typography sx={{ color: theme.palette.text.secondary }}>No projects found</Typography>
              </Box>
            </Grid>
          ) : (
            filtered.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project._id || project.id}>
                <Card
                  className="project-card"
                  id={`project-${project._id || project.id}`}
                  sx={{
                    height: '100%', display: 'flex', flexDirection: 'column',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 16px 48px rgba(124,92,252,0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{
                        width: 44, height: 44, borderRadius: '12px',
                        background: 'linear-gradient(135deg, rgba(124,92,252,0.2), rgba(252,92,125,0.2))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <FolderOpenIcon sx={{ color: '#9B7FFF', fontSize: 20 }} />
                      </Box>
                      <Chip
                        size="small" label={project.status}
                        sx={{
                          ...statusColors[project.status],
                          fontWeight: 600, borderRadius: '8px', fontSize: 11,
                        }}
                      />
                    </Box>
                    <Typography variant="h6" sx={{ fontFamily: 'Syne', fontWeight: 700, mb: 1, fontSize: { xs: 15, sm: 17 } }}>
                      {project.title}
                    </Typography>
                    <Typography sx={{ color: theme.palette.text.secondary, fontSize: 13, mb: 2, lineHeight: 1.6 }}>
                      {project.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {project.techStack?.map((tech) => (
                        <Chip
                          key={tech} label={tech} size="small"
                          sx={{
                            background: isDark ? 'rgba(124,92,252,0.1)' : 'rgba(124,92,252,0.08)',
                            color: theme.palette.primary.light,
                            borderRadius: '6px', fontSize: 11,
                          }}
                        />
                      ))}
                    </Box>

                    {/* Assigned members */}
                    {project.memberIds?.length > 0 && (
                      <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {project.memberIds.map((m) => {
                          const name = m.name || m;
                          return (
                            <Chip
                              key={m._id || m}
                              label={typeof m === 'object' ? m.name : m}
                              size="small"
                              sx={{
                                background: 'rgba(252,92,125,0.1)',
                                color: '#FF7A9A',
                                borderRadius: '6px', fontSize: 10,
                              }}
                            />
                          );
                        })}
                      </Box>
                    )}
                  </CardContent>

                  <CardActions sx={{ px: { xs: 2, sm: 3 }, pb: 2.5, pt: 0, justifyContent: 'space-between' }}>
                    <Button
                      size="small" startIcon={<EditIcon fontSize="small" />}
                      onClick={() => openDialog(project)}
                      sx={{ color: theme.palette.primary.light, fontSize: 12 }}
                    >
                      Edit
                    </Button>
                    <Tooltip title="Delete project">
                      <IconButton size="small" onClick={() => handleDelete(project)} sx={{ color: 'error.main' }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </CardActions>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      )}

      {/* Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        maxWidth="sm"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            mx: { xs: 1, sm: 2 },
            width: { xs: '100%', sm: 'auto' },
            borderRadius: { xs: '16px', sm: '20px' },
          },
        }}
      >
        <Box ref={dialogRef}>
          <DialogTitle sx={{ fontFamily: 'Syne', fontWeight: 700, fontSize: { xs: 17, sm: 20 }, pb: 1 }}>
            {editingProject ? 'Edit Project' : 'New Project'}
          </DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: '16px !important' }}>
            <TextField
              label="Project Title" value={form.title} fullWidth
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <TextField
              label="Description" value={form.description} multiline rows={3} fullWidth
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <TextField
              label="Tech Stack (comma separated)" value={form.techStack} fullWidth
              placeholder="React, Node.js, PostgreSQL"
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
            />
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={form.status} label="Status"
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>

            {/* Multiple members select */}
            <FormControl fullWidth>
              <InputLabel>Assign Members</InputLabel>
              <Select
                multiple
                value={form.memberIds}
                onChange={(e) => setForm({ ...form, memberIds: e.target.value })}
                input={<OutlinedInput label="Assign Members" />}
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((id) => {
                      const m = members.find(m => (m._id || m.id) === id);
                      return m ? (
                        <Chip
                          key={id}
                          label={m.name}
                          size="small"
                          sx={{ background: 'rgba(124,92,252,0.2)', color: '#9B7FFF', borderRadius: '6px' }}
                        />
                      ) : null;
                    })}
                  </Box>
                )}
              >
                {members.map((m) => (
                  <MenuItem key={m._id || m.id} value={m._id || m.id}>
                    {m.name} — {m.role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>

          <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: 3, gap: 1 }}>
            <Button onClick={closeDialog} sx={{ color: theme.palette.text.secondary }}>Cancel</Button>
            <Button
              variant="contained" onClick={handleSave}
              disabled={saving || !form.title || !form.description}
              sx={{ background: 'linear-gradient(135deg, #7C5CFC, #9B7FFF)', minWidth: 100 }}
            >
              {saving ? 'Saving...' : (editingProject ? 'Update' : 'Create')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}