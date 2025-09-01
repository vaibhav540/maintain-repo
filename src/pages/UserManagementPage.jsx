import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Typography,
  Tab,
  Tabs,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  InputAdornment,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import RefreshIcon from '@mui/icons-material/Refresh';
import KeyIcon from '@mui/icons-material/Key';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useNavigate } from "react-router-dom";
import styles from "../styles/UserManagementPageStyles";

const API_KEY = "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU";

const UserManagementPage = () => {
  const [tab, setTab] = useState(0);
  const navigate = useNavigate();

  // Add User states
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    user_name: "",
    account_type: "",
    active_until_days: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

  // Delete User states
  const [users, setUsers] = useState([]);

  // Delete confirmation
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTargetUser, setDeleteTargetUser] = useState(null);

  // Update Password states
  const [updatePasswordModalOpen, setUpdatePasswordModalOpen] = useState(false);
  const [userToUpdate, setUserToUpdate] = useState(null);
  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: ""
  });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  
  // Password visibility states
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const tableContainerRef = useRef(null);

  const handleTabChange = (_, newValue) => setTab(newValue);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFormData({
      email: "",
      password: "",
      user_name: "",
      account_type: "",
      active_until_days: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid = Object.values(formData).every((val) => val !== "");

  const handleBackToQuery = () => {
    navigate("/main");
  };

  // ➕ Add User Submit
  const handleSubmit = async () => {
    setSnackbar({ open: true, message: "Creating user...", severity: "info" });
    const payload = { ...formData };
    handleClose();
    setIsSubmitting(true);
    try {
      const response = await fetch(
        "https://hero-gateway-24k45wua.uc.gateway.dev/add-user-functionality",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setSnackbar({ open: true, message: "User added successfully!", severity: "success" });
      } else {
        setSnackbar({ open: true, message: "Failed to add user", severity: "error" });
      }
    } catch (error) {
      setSnackbar({ open: true, message: "Error adding user", severity: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  // 📥 Fetch Users for Delete and Update Password tabs
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "https://hero-gateway-24k45wua.uc.gateway.dev/delete-user-functionality",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          body: JSON.stringify({ action: "list_users" }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      } else {
        setSnackbar({ open: true, message: "Failed to fetch users", severity: "error" });
      }
    } catch (error) {
      setSnackbar({ open: true, message: "Error fetching users", severity: "error" });
    }
  };

  useEffect(() => {
    if (tab === 1 || tab === 2) {
      fetchUsers();
    }
  }, [tab]);

  // Auto-scroll for Delete User tab
  useEffect(() => {
    if (tab !== 1) return;
    if (!users || users.length === 0) return;
    const t = setTimeout(() => {
      try {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
      } catch (e) {
        // ignore
      }
    }, 80);
    return () => clearTimeout(t);
  }, [users, tab]);

  // ❌ Delete User (open confirmation)
  const handleDelete = (user) => {
    setDeleteTargetUser(user);
    setDeleteConfirmOpen(true);
  };

  // Confirmed delete action
  const confirmDelete = async () => {
    if (!deleteTargetUser) return;
    const userId = deleteTargetUser.user_id;
    setDeleteConfirmOpen(false);
    setSnackbar({ open: true, message: "Deleting user...", severity: "info" });
    try {
      const response = await fetch(
        "https://hero-gateway-24k45wua.uc.gateway.dev/delete-user-functionality",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          body: JSON.stringify({ action: "delete_user", user_id: userId }),
        }
      );

      if (response.ok) {
        setSnackbar({ open: true, message: "User deleted successfully!", severity: "success" });
        fetchUsers();
      } else {
        setSnackbar({ open: true, message: "Failed to delete user", severity: "error" });
      }
    } catch (error) {
      setSnackbar({ open: true, message: "Error deleting user", severity: "error" });
    } finally {
      setDeleteTargetUser(null);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmOpen(false);
    setDeleteTargetUser(null);
  };

  // 🔑 Update Password functions
  const handleOpenUpdatePassword = (user) => {
    setUserToUpdate(user);
    setPasswordData({ newPassword: "", confirmPassword: "" });
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setUpdatePasswordModalOpen(true);
  };

  const handleCloseUpdatePassword = () => {
    setUpdatePasswordModalOpen(false);
    setUserToUpdate(null);
    setPasswordData({ newPassword: "", confirmPassword: "" });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdatePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setSnackbar({ open: true, message: "Passwords do not match", severity: "error" });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const response = await fetch(
        "https://hero-gateway-24k45wua.uc.gateway.dev/update-password-functionality",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          body: JSON.stringify({
            action: "update_password",
            user_id: userToUpdate.user_id,
            email: userToUpdate.email,
            password: passwordData.newPassword
          }),
        }
      );

      if (response.ok) {
        setSnackbar({ open: true, message: "Password updated successfully!", severity: "success" });
        handleCloseUpdatePassword();
      } else {
        setSnackbar({ open: true, message: "Failed to update password", severity: "error" });
      }
    } catch (error) {
      setSnackbar({ open: true, message: "Error updating password", severity: "error" });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  // Refresh handler
  const handleRefreshUsers = () => {
    fetchUsers();
    setSnackbar({ open: true, message: "Refreshing users...", severity: "info" });
  };

  return (
    <Box sx={styles.container}>
      {/* Page Header with Back Button */}
      <Box sx={styles.pageHeader}>
        <Typography variant="h4" sx={styles.header}>User Management</Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBackToQuery}
          sx={styles.backButton}
        >
          Back to Query
        </Button>
      </Box>

      <Tabs value={tab} onChange={handleTabChange} sx={styles.tabs}>
        <Tab label="Add User" />
        <Tab label="Delete User" />
        <Tab label="Update Password" />
      </Tabs>

      {/* ➕ Add User Tab */}
      {tab === 0 && (
        <Box sx={{ px: 3 }}>
          <Button variant="outlined" sx={styles.addButton} onClick={handleClickOpen}>
            Add User
          </Button>

          <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{ sx: styles.dialogPaper }}>
            <DialogTitle sx={styles.dialogTitle}>Add New User</DialogTitle>
            <DialogContent sx={styles.dialogContent}>
              <TextField
                margin="dense"
                placeholder="Email Address"
                name="email"
                fullWidth
                value={formData.email}
                onChange={handleInputChange}
                helperText="This will be used for login"
                InputLabelProps={{ shrink: false }}
              />
              <TextField
                margin="dense"
                placeholder="Password"
                name="password"
                type="password"
                fullWidth
                value={formData.password}
                onChange={handleInputChange}
                helperText="Minimum 8 characters recommended"
                InputLabelProps={{ shrink: false }}
              />
              <TextField
                margin="dense"
                placeholder="Full Name"
                name="user_name"
                fullWidth
                value={formData.user_name}
                onChange={handleInputChange}
                helperText="As it should appear in the system"
                InputLabelProps={{ shrink: false }}
              />
              <TextField
                margin="dense"
                placeholder="Account Type"
                name="account_type"
                select
                fullWidth
                value={formData.account_type}
                onChange={handleInputChange}
                helperText="Choose appropriate access level"
                InputLabelProps={{ shrink: false }}
              >
                <MenuItem value="external">External User</MenuItem>
                <MenuItem value="internal">Internal User</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="super_admin">Super Admin</MenuItem>
              </TextField>
              <TextField
                margin="dense"
                placeholder="Account Validity (days)"
                name="active_until_days"
                type="number"
                fullWidth
                value={formData.active_until_days}
                onChange={handleInputChange}
                helperText="How long the account should remain active"
                InputLabelProps={{ shrink: false }}
              />
            </DialogContent>
            <DialogActions sx={styles.dialogActions}>
              <Button onClick={handleClose} variant="outlined" sx={styles.addButton}>Cancel</Button>
              <Button
                onClick={handleSubmit}
                disabled={!isFormValid || isSubmitting}
                variant="outlined"
                sx={styles.addButton}
              >
                {isSubmitting ? "Creating..." : "Create User"}
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      )}

      {/* ❌ Delete User Tab */}
      {tab === 1 && (
        <Box sx={{ px: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
            <Button
              startIcon={<RefreshIcon />}
              onClick={handleRefreshUsers}
              sx={{ ...styles.addButton, minWidth: 110 }}
            >
              Refresh
            </Button>
          </Box>

          <TableContainer
            component={Paper}
            sx={styles.tableContainerScrollable}
            ref={tableContainerRef}
          >
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>User Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Account Type</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user, idx) => (
                  <TableRow
                    key={user.user_id}
                    sx={{
                      backgroundColor: (idx % 2 === 1) ? styles.sidebarBg || '#FFEFEF' : '#fff'
                    }}
                  >
                    <TableCell>{user.user_name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.account_type}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(user)}
                        size="small"
                        aria-label={`delete-${user.user_id}`}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* 🔑 Update Password Tab */}
      {tab === 2 && (
        <Box sx={{ px: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
            <Button
              startIcon={<RefreshIcon />}
              onClick={handleRefreshUsers}
              sx={{ ...styles.addButton, minWidth: 110 }}
            >
              Refresh
            </Button>
          </Box>

          <TableContainer component={Paper} sx={styles.tableContainerScrollable}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>User Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Account Type</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user, idx) => (
                  <TableRow
                    key={user.user_id}
                    sx={{
                      backgroundColor: (idx % 2 === 1) ? styles.sidebarBg || '#FFEFEF' : '#fff'
                    }}
                  >
                    <TableCell>{user.user_name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.account_type}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenUpdatePassword(user)}
                        size="small"
                        aria-label={`update-password-${user.user_id}`}
                      >
                        <KeyIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={cancelDelete}
        PaperProps={{ sx: styles.dialogPaper }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 3, pt: 3 }}>
          <Box sx={{
            bgcolor: deleteTargetUser?.account_type === 'super_admin' ? 'rgba(198,40,40,0.08)' : 'rgba(255,193,7,0.08)',
            borderRadius: '12px', p: 1.25
          }}>
            <WarningAmberIcon sx={{ color: deleteTargetUser?.account_type === 'super_admin' ? '#C62828' : '#F9A825', fontSize: 28 }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {deleteTargetUser?.account_type === 'super_admin' ? '🛑Delete Super Admin Account!!!🛑' : 'Confirm Delete'}
          </DialogTitle>
        </Box>

        <DialogContent sx={{ ...styles.dialogContent, pt: 2 }}>
          <Typography variant="body1" sx={{ mb: 2 ,fontWeight: '400'}}>
            {deleteTargetUser?.account_type === 'super_admin'
              ? "You are about to delete a Super Admin account. This action cannot be undone. Please ensure you have proper authorization before proceeding."
              : "Are you sure you want to delete this user access?"}
          </Typography>
          {deleteTargetUser && (
            <Box sx={{ fontSize: 13, color: '#666', mt: 1 }}>
              <div><strong>User:</strong> {deleteTargetUser.user_name || deleteTargetUser.email}</div>
              <div><strong>Type:</strong> {deleteTargetUser.account_type}</div>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{
          ...styles.dialogActions,
          justifyContent: 'center',
          pb: 3,
          alignItems: 'center'
        }}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', width: '100%' }}>
            <Button
              onClick={cancelDelete}
              variant="outlined"
              sx={{ ...styles.addButton, minWidth: 120 }}
            >
              Cancel
            </Button>

            <Button
              onClick={confirmDelete}
              variant="outlined"
              sx={{
                ...(deleteTargetUser?.account_type === 'super_admin' ? styles.dangerButtonSuper : styles.dangerButton),
                minWidth: 120
              }}
            >
              Delete
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      {/* Update Password Dialog */}
      <Dialog
        open={updatePasswordModalOpen}
        onClose={handleCloseUpdatePassword}
        PaperProps={{ sx: styles.dialogPaper }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{...styles.dialogTitle, textAlign: 'center'}}>
          Update Password for {userToUpdate?.user_name || userToUpdate?.email}
        </DialogTitle>
        <DialogContent sx={{...styles.dialogContent, textAlign: 'center'}}>
          <TextField
            autoFocus
            margin="dense"
            name="newPassword"
            placeholder="New Password"
            type={showNewPassword ? "text" : "password"}
            fullWidth
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            sx={{ mb: 2 }}
            InputProps={{
              style: { textAlign: 'center' },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    edge="end"
                  >
                    {showNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            margin="dense"
            name="confirmPassword"
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            fullWidth
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            InputProps={{
              style: { textAlign: 'center' },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>
        <DialogActions sx={{...styles.dialogActions, justifyContent: 'center'}}>
          <Button onClick={handleCloseUpdatePassword} sx={styles.addButton}>
            Cancel
          </Button>
          <Button 
            onClick={handleUpdatePassword} 
            disabled={isUpdatingPassword || !passwordData.newPassword || !passwordData.confirmPassword}
            sx={styles.addButton}
          >
            {isUpdatingPassword ? "Updating..." : "Update Password"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar Alerts */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default UserManagementPage;