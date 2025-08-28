import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    Box, Typography, Card, CardContent, CardHeader, Avatar,
    Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, Button, Dialog, DialogTitle, DialogContent,
    DialogActions, TextField, Select, MenuItem, Snackbar, Alert,
    IconButton, Tooltip, CircularProgress, Grid, Divider, Chip,
    InputAdornment, Badge, styled
} from '@mui/material';
import {
    Add, Edit, Delete, Refresh, Logout, Search,
    Person, AdminPanelSettings, SupervisedUserCircle, FilterList
} from '@mui/icons-material';

const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
        boxShadow: '0 12px 48px rgba(0,0,0,0.1)'
    }
}));

const StyledButton = styled(Button)(({ theme }) => ({
    borderRadius: '12px',
    padding: '10px 20px',
    textTransform: 'none',
    fontWeight: 600,
    letterSpacing: '0.5px'
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        '& fieldset': {
            borderColor: '#e0e0e0'
        },
        '&:hover fieldset': {
            borderColor: theme.palette.primary.main
        }
    }
}));

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [authLoading, setAuthLoading] = useState(true);
    const [accessDenied, setAccessDenied] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'client'
    });

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setAccessDenied(true);
                setAuthLoading(false);
                return;
            }

            try {
                const response = await axios.get('http://localhost:8000/api/user-id', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    params: {
                        token: token
                    }
                });

                if (response.data.status === 'success' && response.data.role === 'superadmin') {
                    setAuthLoading(false);
                    fetchUsers();
                } else {
                    setAccessDenied(true);
                    setAuthLoading(false);
                }
            } catch (error) {
                console.error('Error verifying token:', error);
                setAccessDenied(true);
                setAuthLoading(false);
            }
        };

        checkAuth();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://127.0.0.1:8000/api/users', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            setUsers(response.data);
            setLoading(false);
        } catch (error) {
            setSnackbar({ open: true, message: 'Failed to fetch users', severity: 'error' });
            setUsers([]);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleOpenCreateDialog = () => {
        setCurrentUser(null);
        setFormData({
            name: '',
            email: '',
            password: '',
            role: 'client'
        });
        setOpenDialog(true);
    };

    const handleOpenEditDialog = (user) => {
        setCurrentUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            password: '',
            role: user.role
        });
        setOpenDialog(true);
    };

    const handleOpenDeleteDialog = (user) => {
        setCurrentUser(user);
        setOpenDeleteDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setOpenDeleteDialog(false);
    };

    const handleSubmit = async () => {
        try {
            const dataToSend = { ...formData };
            
            // Remove password field if it's empty during update
            if (currentUser && !dataToSend.password) {
                delete dataToSend.password;
            }

            const config = {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            };

            if (currentUser) {
                await axios.put(`http://127.0.0.1:8000/api/users/${currentUser.id}`, dataToSend, config);
                setSnackbar({ open: true, message: 'User updated successfully', severity: 'success' });
            } else {
                await axios.post('http://127.0.0.1:8000/api/users', dataToSend, config);
                setSnackbar({ open: true, message: 'User created successfully', severity: 'success' });
            }
            fetchUsers();
            setOpenDialog(false);
        } catch (error) {
            setSnackbar({ 
                open: true, 
                message: error.response?.data?.errors 
                    ? Object.values(error.response.data.errors).flat().join(', ')
                    : 'Operation failed',
                severity: 'error'
            });
        }
    };

    const handleDelete = async () => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/users/${currentUser.id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            setSnackbar({ open: true, message: 'User deleted successfully', severity: 'success' });
            fetchUsers();
            setOpenDeleteDialog(false);
        } catch (error) {
            setSnackbar({ open: true, message: 'Failed to delete user', severity: 'error' });
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post('http://127.0.0.1:8000/api/logout');
            localStorage.removeItem('token');
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'all' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const getRoleCount = (role) => users.filter(user => user.role === role).length;

    const getRoleIcon = (role) => {
        switch(role) {
            case 'admin': return <AdminPanelSettings />;
            case 'superadmin': return <SupervisedUserCircle />;
            default: return <Person />;
        }
    };

    if (authLoading) {
        return (
            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh',
                backgroundColor: '#f8fafc'
            }}>
                <CircularProgress size={60} />
            </Box>
        );
    }

    if (accessDenied) {
        return (
            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh',
                backgroundColor: '#f8fafc',
                flexDirection: 'column',
                textAlign: 'center',
                p: 4
            }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#ef4444' }}>
                    Access Denied
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: '#64748b' }}>
                    You don't have permission to access this page.
                </Typography>
                <Button 
                    variant="contained" 
                    onClick={() => navigate('/')}
                    sx={{ 
                        backgroundColor: '#3b82f6',
                        '&:hover': { backgroundColor: '#2563eb' }
                    }}
                >
                    Go to Home
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4, backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            <StyledCard sx={{ mb: 4 }}>
                <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: '#1e293b' }}>
                            User Management
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Tooltip title="Refresh">
                                <IconButton 
                                    onClick={fetchUsers} 
                                    sx={{ 
                                        backgroundColor: '#f1f5f9',
                                        '&:hover': { backgroundColor: '#e2e8f0' }
                                    }}
                                >
                                    <Refresh sx={{ color: '#64748b' }} />
                                </IconButton>
                            </Tooltip>
                            <StyledButton 
                                variant="contained" 
                                startIcon={<Logout />} 
                                onClick={handleLogout}
                                sx={{ 
                                    backgroundColor: '#ef4444',
                                    '&:hover': { backgroundColor: '#dc2626' }
                                }}
                            >
                                Logout
                            </StyledButton>
                        </Box>
                    </Box>

                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid item xs={12} md={4}>
                            <StyledCard sx={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>Total Users</Typography>
                                            <Typography variant="h4" sx={{ fontWeight: 700 }}>{users.length}</Typography>
                                        </Box>
                                        <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                                            <Person sx={{ fontSize: '1.75rem' }} />
                                        </Avatar>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <StyledCard sx={{ backgroundColor: '#8b5cf6', color: 'white' }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>Admins</Typography>
                                            <Typography variant="h4" sx={{ fontWeight: 700 }}>{getRoleCount('admin')}</Typography>
                                        </Box>
                                        <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                                            <AdminPanelSettings sx={{ fontSize: '1.75rem' }} />
                                        </Avatar>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <StyledCard sx={{ backgroundColor: '#10b981', color: 'white' }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>Clients</Typography>
                                            <Typography variant="h4" sx={{ fontWeight: 700 }}>{getRoleCount('client')}</Typography>
                                        </Box>
                                        <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                                            <SupervisedUserCircle sx={{ fontSize: '1.75rem' }} />
                                        </Avatar>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <StyledTextField
                            variant="outlined"
                            placeholder="Search users..."
                            size="small"
                            sx={{ width: 320 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: '#94a3b8' }} />
                                    </InputAdornment>
                                ),
                                sx: { backgroundColor: 'white' }
                            }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Select
                                value={filterRole}
                                onChange={(e) => setFilterRole(e.target.value)}
                                size="small"
                                sx={{ 
                                    width: 160, 
                                    borderRadius: '12px',
                                    backgroundColor: 'white',
                                    '& .MuiSelect-select': { py: 1 }
                                }}
                                startAdornment={
                                    <InputAdornment position="start" sx={{ ml: 1, mr: -1 }}>
                                        <FilterList sx={{ color: '#94a3b8' }} />
                                    </InputAdornment>
                                }
                            >
                                <MenuItem value="all">All Roles</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                                <MenuItem value="client">Client</MenuItem>
                                <MenuItem value="superadmin">SuperAdmin</MenuItem>
                            </Select>
                            <StyledButton 
                                variant="contained" 
                                startIcon={<Add />} 
                                onClick={handleOpenCreateDialog}
                                sx={{ backgroundColor: '#3b82f6' }}
                            >
                                New User
                            </StyledButton>
                        </Box>
                    </Box>
                </CardContent>
            </StyledCard>

            <StyledCard>
                <CardHeader 
                    title={
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b' }}>
                            User List
                        </Typography>
                    }
                    subheader={
                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                            {`Showing ${filteredUsers.length} of ${users.length} users`}
                        </Typography>
                    }
                    sx={{ borderBottom: '1px solid #e2e8f0' }}
                />
                <CardContent sx={{ p: 0 }}>
                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
                            <CircularProgress />
                        </Box>
                    ) : filteredUsers.length === 0 ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
                            <Typography sx={{ color: '#64748b' }}>No users found</Typography>
                        </Box>
                    ) : (
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>User</TableCell>
                                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Email</TableCell>
                                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Role</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600, color: '#475569' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredUsers.map((user) => (
                                        <TableRow 
                                            key={user.id} 
                                            hover 
                                            sx={{ 
                                                '&:last-child td': { borderBottom: 0 },
                                                '&:hover': { backgroundColor: '#f8fafc' }
                                            }}
                                        >
                                            <TableCell>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Avatar 
                                                        sx={{ 
                                                            mr: 2, 
                                                            width: 40, 
                                                            height: 40,
                                                            backgroundColor: 
                                                                user.role === 'superadmin' ? '#3b82f6' :
                                                                user.role === 'admin' ? '#8b5cf6' : '#10b981'
                                                        }}
                                                    >
                                                        {getRoleIcon(user.role)}
                                                    </Avatar>
                                                    <Box>
                                                        <Typography fontWeight={600}>{user.name}</Typography>
                                                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                            ID: {user.id}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Typography>{user.email}</Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={user.role}
                                                    sx={{
                                                        backgroundColor: 
                                                            user.role === 'superadmin' ? 'rgba(59, 130, 246, 0.1)' :
                                                            user.role === 'admin' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                                        color: 
                                                            user.role === 'superadmin' ? '#3b82f6' :
                                                            user.role === 'admin' ? '#8b5cf6' : '#10b981',
                                                        fontWeight: 500,
                                                        px: 1
                                                    }}
                                                />
                                            </TableCell>
                                            <TableCell align="right">
                                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                                                    <Tooltip title="Edit">
                                                        <IconButton 
                                                            onClick={() => handleOpenEditDialog(user)}
                                                            sx={{ 
                                                                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                                                                '&:hover': { backgroundColor: 'rgba(59, 130, 246, 0.2)' }
                                                            }}
                                                        >
                                                            <Edit sx={{ color: '#3b82f6' }} />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Delete">
                                                        <IconButton 
                                                            onClick={() => handleOpenDeleteDialog(user)}
                                                            sx={{ 
                                                                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                                                '&:hover': { backgroundColor: 'rgba(239, 68, 68, 0.2)' }
                                                            }}
                                                        >
                                                            <Delete sx={{ color: '#ef4444' }} />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </CardContent>
            </StyledCard>

            <Dialog 
                open={openDialog} 
                onClose={handleCloseDialog} 
                fullWidth 
                maxWidth="sm"
                PaperProps={{ sx: { borderRadius: '16px' } }}
            >
                <DialogTitle sx={{ fontWeight: 700, color: '#1e293b', pb: 1 }}>
                    {currentUser ? 'Edit User' : 'Create New User'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <StyledTextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                variant="outlined"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <StyledTextField
                                fullWidth
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                variant="outlined"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <StyledTextField
                                fullWidth
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                variant="outlined"
                                placeholder={currentUser ? "Leave blank to keep current password" : ""}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Select
                                fullWidth
                                label="Role"
                                name="role"
                                value={formData.role}
                                onChange={handleInputChange}
                                variant="outlined"
                                sx={{ borderRadius: '12px' }}
                            >
                                <MenuItem value="client">Client</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                                <MenuItem value="superadmin">SuperAdmin</MenuItem>
                            </Select>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 0 }}>
                    <StyledButton onClick={handleCloseDialog}>Cancel</StyledButton>
                    <StyledButton 
                        onClick={handleSubmit} 
                        variant="contained" 
                        sx={{ backgroundColor: '#3b82f6' }}
                    >
                        {currentUser ? 'Update User' : 'Create User'}
                    </StyledButton>
                </DialogActions>
            </Dialog>

            <Dialog 
                open={openDeleteDialog} 
                onClose={handleCloseDialog} 
                maxWidth="xs"
                PaperProps={{ sx: { borderRadius: '16px' } }}
            >
                <DialogTitle sx={{ fontWeight: 700, color: '#1e293b' }}>Confirm Deletion</DialogTitle>
                <DialogContent>
                    <Typography sx={{ color: '#64748b' }}>
                        Are you sure you want to permanently delete <strong>{currentUser?.name}</strong>?
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 0 }}>
                    <StyledButton onClick={handleCloseDialog}>Cancel</StyledButton>
                    <StyledButton 
                        onClick={handleDelete} 
                        variant="contained" 
                        sx={{ backgroundColor: '#ef4444' }}
                    >
                        Delete User
                    </StyledButton>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert 
                    onClose={handleCloseSnackbar} 
                    severity={snackbar.severity}
                    sx={{ 
                        width: '100%',
                        borderRadius: '12px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Users;