import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Paper,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Logout,
  AdminPanelSettings,
} from "@mui/icons-material";

import heroLogo from "../../assets/logos/heroLogo.svg";

import { useDispatch, useSelector } from "react-redux";
import { setChatLogout, setLogout } from "../../redux/actions";

const Navbar = ({ Main }) => {
  const dispatch = useDispatch();
  const accountDetails = useSelector((state) => state.account.accountDetails);
  const location = useLocation();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleLogout = () => {
    navigate("/");
    dispatch(setLogout());
    dispatch(setChatLogout());
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        height: "70px",
        backgroundColor: "white",
      }}
    >
      <Paper sx={{ 
        borderRadius: 0, 
        boxShadow: "none",
        height: "100%"
      }}>
        <Toolbar
          sx={{
            minHeight: "70px !important",
            height: "70px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 24px",
          }}
        >
          <Box 
            sx={{ 
              display: "flex", 
              alignItems: "center",
              height: "100%"
            }}
          >
            <img
              onClick={() => {
                // Navigate back to main page if on a sub-route, otherwise stay on main
                if (location.pathname !== "/main") {
                  navigate("/main");
                }
              }}
              src={heroLogo}
              alt="Hero logo"
              style={{
                cursor:"pointer",
                height: "85px",
                width: "auto",
                objectFit: "contain"
              }}
            />
          </Box>

          <Box 
            sx={{ 
              display: "flex", 
              alignItems: "center",
              height: "100%"
            }}
          >
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <MenuItem sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {accountDetails?.email}
              </MenuItem>
              <MenuItem
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
                onClick={handleLogout}
              >
                <Logout fontSize="small" /> Sign‑out
              </MenuItem>
            </Menu>

            <IconButton 
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                padding: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100%"
              }}
            >
              <Avatar 
                sx={{
                  backgroundColor: "black",
                  width: 42,
                  height: 42,
                  fontSize: "1.1rem"
                }}
              >
                {accountDetails?.email?.charAt(0)?.toUpperCase()}
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </Paper>
    </AppBar>
  );
};

export default Navbar;