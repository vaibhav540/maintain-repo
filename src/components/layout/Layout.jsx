// src/components/layout/Layout.jsx
import React from "react";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { setIsSidebarOpen, setSessionID } from "../../redux/actions";
import useChat from "../../hooks/useChat";
import { useLocation } from "react-router-dom";

const drawerWidth = 240;
const collapsedWidth = 85;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "sidebarWidth" })(
  ({ theme, sidebarWidth }) => ({
    flexGrow: 1,
    padding: theme.spacing(2),
    width: "100%",
    transition: theme.transitions.create(["margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: sidebarWidth ? `${sidebarWidth}px` : "0px",
    transitionProperty: "margin",
    marginTop: "60px",
  })
);

const Layout = ({ children }) => {
  const dispatch = useDispatch();
  const isSidebarOpen = useSelector((state) => state.account.isSidebarOpen);
  const location = useLocation();
  const segment =
    location.pathname === "/main/image-query"
      ? "imageQuery"
      : location.pathname === "/main/video-query"
      ? "videoQuery"
      : "imageQuery";
  const { startNewChat } = useChat(segment);
  const allChatData = useSelector((state) => state.chat[segment].allChat);

  const handleToggle = (value) => {
    dispatch(setIsSidebarOpen(value));
  };

  // Hide sidebar for admin dashboard and main page
  const isSidebarVisible = ["/main/image-query", "/main/video-query","/main/image-training","/main","/main/manage-users"].includes(location.pathname);

  return (
    <Box sx={{ display: "flex" }}>
      {/* <Navbar Main={Main} /> */}
       {isSidebarVisible && ( 
        <Box
    sx={{
      width: isSidebarOpen ? drawerWidth : collapsedWidth,
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 1200,
      transition: 'width 0.3s ease-in-out',
      boxShadow: '5px 0 15px -3px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
    }}
  >
    <Sidebar />
  </Box>
      //   <Drawer
      //     variant="persistent"
      //     anchor="left"
      //     open={open}
      //     sx={{
      //       width: open ? drawerWidth : 0,
      //       flexShrink: 0,
      //       "& .MuiDrawer-paper": {
      //         width: drawerWidth,
      //         boxSizing: "border-box",
      //       },
      //     }}
      //   >
      // <Sidebar />

          // <Toolbar /> 
          // <Box sx={{ overflow: "auto", border: '1px solid #eee', borderRadius: 1}}> 
            //  <Box
            //   sx={{
            //     display: "flex",
            //     alignItems: "center",
            //     justifyContent: "space-between",
            //     pr: 3,
            //     pb: 1,
            //   }}
            // >
            //   <IconButton onClick={() => handleToggle(false)}>
            //     <ChevronLeftIcon />
            //   </IconButton>
            //   <Button
            //     size="small"
            //     sx={{ px: 2, py: 0, borderRadius: 3 }}
            //     variant="outlined"
            //     startIcon={<Add />}
            //     onClick={() => startNewChat()}
            //   >
            //     New Chat
            //   </Button>
            // </Box>
            // <Divider /> 
            // {allChatData.length > 0 && (
            //   <Box sx={{ px: 2, mt: 1 }}>
            //     <Typography variant="subtitle2" gutterBottom>
            //       Recent
            //     </Typography>
            //   </Box>
            // )} 

            
          //  </Box> 
        //  </Drawer>
      )} 
      <Main sidebarWidth={isSidebarVisible ? (isSidebarOpen ? drawerWidth : collapsedWidth) : 0}>{children}</Main>
    </Box>
  );
};

export default Layout;