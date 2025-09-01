import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Tooltip,
  Avatar,
  Collapse
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  BookmarkBorder,
  Delete,
  ExpandLess,
  ExpandMore,
  Add
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setChat, setSessionID, deleteSession, setIsSidebarOpen, setLogout, setChatLogout, setIsFirstLoading } from '../../redux/actions';
import { hasPermission } from '../../utils/roleUtils';
import useChat from '../../hooks/useChat';

import heroLogo from "../../assets/logos/heroLogo.svg";
import heroMotorLogo from "../../assets/logos/heroMotorLogo.png"; 

const Sidebar = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [hoveredSession, setHoveredSession] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const accountDetails = useSelector((state) => state.account.accountDetails);
  const userRole = useSelector((state) => state.account.userRole);


  // Use active segment from Redux to filter recent searches for the current tab
  const segment = useSelector((state) => state.chat.segment) || "imageQuery";
  const activeTool = useSelector((state) => state.account.activeTool || state.activeTool || 'image');

  // Get data from Redux store (guard for undefined segment slice on first paint)
  const allChatData = useSelector((state) => state.chat?.[segment]?.allChat || []);
  const sessionID = useSelector((state) => state.chat?.[segment]?.session_id || null);
  const { startNewChat } = useChat(segment);

  // Process sessions from Redux data (filter out uploads and image training)
  const processedSessions = useMemo(() => {
    const filteredAllChat = (allChatData || []).filter((msg) => {
      const prompt = (msg?.input_prompt || '').toString().toLowerCase();
      const isTrainingOrUpload = !!msg?.meta_skip_recent || !!msg?.folder_path || !!msg?.upload_data || prompt.startsWith('create folder');
      return !isTrainingOrUpload;
    });

    const sessions = filteredAllChat.reduce((acc, message) => {
      const session = acc[message.session_id] || [];
      return { ...acc, [message.session_id]: [...session, message] };
    }, {});

    return Object.values(sessions)
      .map((arr) => [...arr].sort((a, b) => new Date(a.created_on) - new Date(b.created_on)))
      .filter(session => {
        const firstPrompt = (session?.[0]?.input_prompt || '').toString();
        return firstPrompt.toLowerCase().includes(searchQuery.toLowerCase());
      })
      .sort((a, b) => 
        new Date(b[0].created_on) - new Date(a[0].created_on)
      );
  }, [allChatData, searchQuery]);

  useEffect(() => {
    console.log("All Chat Data:", allChatData);
    console.log("Processed Sessions:", processedSessions);
  }, [allChatData, processedSessions]);

  // Show only the first two words followed by ellipsis for recent searches
  const truncateText = (text) => {
    if (!text) return '';
    const words = text.toString().trim().split(/\s+/);
    if (words.length <= 3) return words.join(' ');
    return words.slice(0, 3).join(' ') + '...';
  };

  // Sync global sidebar open state with local minimized state
  useEffect(() => {
    dispatch(setIsSidebarOpen(!isMinimized));
  }, [dispatch, isMinimized]);

  const handleToggleMinimize = () => {
    setIsMinimized((prev) => !prev);
  };

  const handleLogout = () => {
    navigate("/");
    dispatch(setLogout());
    dispatch(setChatLogout());
  };

 // Extract first part of email before '@'
let displayName = accountDetails?.email?.split('@')[0] || 'User';

// Capitalize the first letter
displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);

// For initials (first character only, uppercase)
const userInitial = displayName.charAt(0);




  return (
    <Box
      sx={{
        width: isMinimized ? 85 : 240,
        height: '100vh',
        bgcolor: "#FFEFEF",
        // bgcolor: "#64a316ff",
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.3s ease',
        position: 'relative',
        borderRight: '1px solid #ffe0e0',
        padding:'18px 15px 18px 18px'
      }}
    >
      {/* Header with Logo - KEEP AS IS */}
     


<Box
  sx={{
    p: isMinimized ? 1 : 2,
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    // borderBottom: '1px solid #ffe0e0',
    minHeight: 64,
    justifyContent: isMinimized ? 'center' : 'flex-start' // Center when minimized
  }}
>
  {!isMinimized ? (
    <>
      <Box
        sx={{
          display: "flex",
          height: "34px",
          width: "105px",
          cursor: "pointer"
        }}
        onClick={() => {
          if (location.pathname !== "/main") {
            navigate("/main");
          }
        }}
      >
        <img
          src={heroLogo}
          alt="Hero logo"
          style={{
            height: "100%",
            width: "100%",
            objectFit: "cover"
          }}
        />
      </Box>
      
     <IconButton
  size="small"
  onClick={handleToggleMinimize}
  sx={{
    ml: 'auto',
    color: '#666',
    padding: 0, // removes extra padding around image
    mr: 2
  }}
>
  <img
    src="/dock_to_right_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24%201@2x%20(1).png"
    alt="Dock to right"
    style={{ width: 24, height: 24 }}
  />
</IconButton>

    </>
  ) : (
    // Show only Hero Motor logo when minimized - no toggle button
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        width: '100%',
        height: '40px'
      }}
      onClick={() => setIsMinimized(false)} // Click on logo to expand
    >
      <img
        src={heroMotorLogo}
        alt="Hero Motor logo"
        style={{
          height: "40px",
          width: "40px",
          objectFit: "contain"
        }}
      />
    </Box>
  )}
</Box>

      {/* Navigation Items - KEEP AS IS */}
      <Box sx={{py:2}}>
        <List sx={{ p: 0 }}>
          <ListItemButton
            sx={{
              borderRadius: 1,
              // mb: 1,
              // py: 1.5,
              '&:hover': {
                bgcolor: '#ffe8e8'
              }
            }}
            onClick={startNewChat}
          >
            <ListItemIcon sx={{ minWidth: isMinimized ? 0 : 40, color: '#666' }}>
              {/* <Search /> */}
               
  <img
    src="/feature_search_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24 1.png"
    alt="feature search"
    style={{ width: 24, height: 24 }}
  />
            </ListItemIcon>
            {!isMinimized && (
              <ListItemText 
                primary="New Search" 
                primaryTypographyProps={{
                  fontSize: '14px',
                  color: '#333'
                }}
              />
            )}
          </ListItemButton>

          <ListItemButton
            sx={{
              borderRadius: 1,
              // mb: 1,
              // py: 1.5,
              '&:hover': {
                bgcolor: '#ffe8e8'
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: isMinimized ? 0 : 40, color: '#666' }}>
              {/* <BookmarkBorder /> */}
              <img
    src="/saved_search_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24 1.png"
    alt="saved search"
    style={{ width: 24, height: 24 }}
  />
            </ListItemIcon>
            {!isMinimized && (
              <ListItemText 
                primary="Saved Assets" 
                primaryTypographyProps={{
                  fontSize: '14px',
                  color: '#333'
                }}
              />
            )}
          </ListItemButton>
        </List>
      </Box>

      {/* Recent Searches Header */}
      {!isMinimized && activeTool !== 'image-training' && (
      <Box sx={{ px: 2, mt: 4 }}>
          <Typography
            variant="subtitle2"
            sx={{
              color: '#666',
              fontSize: '12px',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: 0.5
            }}
          >
            Recent Searches
          </Typography>
        </Box>
      )}

      {/* UPDATED: Scrollable Session List using processedSessions */}
      {activeTool !== 'image-training' && (
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          px: isMinimized ? 0.5 : 1,
          '&::-webkit-scrollbar': {
            width: '6px'
          },
          '&::-webkit-scrollbar-track': {
            bgcolor: 'transparent'
          },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: '#ddd',
            borderRadius: '3px',
            '&:hover': {
              bgcolor: '#ccc'
            }
          }
        }}
      >
        <List sx={{ p: 0 }}>
          {processedSessions.map((session) => (
            <ListItemButton
              key={session[0].session_id}
              selected={sessionID === session[0].session_id}
              onMouseEnter={() => setHoveredSession(session[0].session_id)}
              onMouseLeave={() => setHoveredSession(null)}
              onClick={() => {
                dispatch(setChat(session, segment));
                dispatch(setSessionID(session[0].session_id, segment));
                // Ensure chat area renders when opening a previous session from a blank "New Search" state
                dispatch(setIsFirstLoading(false));
              }}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                py: 1,
                px: isMinimized ? 1 : 1.5,
                position: 'relative',
                bgcolor: sessionID === session[0].session_id ? '#ffe8e8' : 'transparent',
                '&:hover': {
                  bgcolor: sessionID === session[0].session_id ? '#ffe8e8' : '#fff5f5'
                },
                '&.Mui-selected': {
                  bgcolor: '#ffe8e8',
                  '&:hover': {
                    bgcolor: '#ffe8e8'
                  }
                }
              }}
            >
              {isMinimized ? (
                <Tooltip title={session[0].input_prompt} placement="right">
                  <Box
                    sx={{
                      width: '100%',
                      height: 32,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#666',
                      fontSize: '12px',
                      fontWeight: 500
                    }}
                  >
                    {session[0].input_prompt.charAt(0).toUpperCase()}
                  </Box>
                </Tooltip>
              ) : (
                <>
                  <ListItemText
                    primary={truncateText(session[0].input_prompt)}
                    primaryTypographyProps={{
                      fontSize: '13px',
                      color: '#333',
                      fontWeight: sessionID === session[0].session_id ? 500 : 400,
                      noWrap: true,
                      sx: {
                        pr: 4, // leave room for delete icon
                        maxWidth: '100%',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }
                    }}
                  />
                  <Box sx={{ position: 'absolute', right: 8, top: 8 }}>
                    {hoveredSession === session[0].session_id && (
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(deleteSession(session[0].session_id, segment));
                        }}
                        sx={{
                          p: 0.5,
                          color: '#999',
                          '&:hover': {
                            color: '#ee2326',
                            bgcolor: 'rgba(238, 35, 38, 0.1)'
                          }
                        }}
                      >
                        <Delete sx={{ fontSize: 16 }} />
                      </IconButton>
                    )}
                  </Box>
                </>
              )}
            </ListItemButton>
          ))}
        </List>
      </Box>
      )}

      {/* User Profile Section - Change hover color */}
      <Box
        sx={{
          borderTop: '1px solid #ffe0e0',
          p: isMinimized ? 1 : 1.5,
          mt: 'auto'
        }}
      >
        <ListItemButton
          onClick={() => !isMinimized && setUserMenuOpen(!userMenuOpen)}
          sx={{
            borderRadius: 1,
            py: 1,
            px: isMinimized ? 1.5 : 2,
            '&:hover': {
              bgcolor: '#ffe8e8'
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: isMinimized ? 0 : 40 }}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: '#ee2326',
                fontSize: '14px'
              }}
            >
              {userInitial}
            </Avatar>
          </ListItemIcon>
          {!isMinimized && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
              <Typography
                sx={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#333',
                  maxWidth: 140,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {displayName}
              </Typography>
              <Box sx={{ ml: 'auto', pr: 0.5 }}>
                {userMenuOpen ? <ExpandLess style={{ color: '#666' }} /> : <ExpandMore style={{ color: '#666' }} />}
              </Box>
            </Box>
          )}
        </ListItemButton>
        
        {!isMinimized && (
          <Collapse in={userMenuOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4, py: 0.5 }}>
                <ListItemText 
                  primary={accountDetails?.email || 'User'}
                  primaryTypographyProps={{ 
                    fontSize: '12px',
                    sx: {
                      maxWidth: 160,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }
                  }}
                />
              </ListItemButton>
              {hasPermission(userRole, 'manageUsers') && (
                <ListItemButton sx={{ pl: 4, py: 0.5 }} onClick={() => {
                  navigate('/main/manage-users');
                  setUserMenuOpen(false); // Auto-close dropdown
                }}>
                  <ListItemText 
                    primary="Manage Users" 
                    primaryTypographyProps={{ fontSize: '12px' }}
                  />
                </ListItemButton>
              )}
              <ListItemButton sx={{ pl: 4, py: 0.5 }} onClick={handleLogout}>
                <ListItemText 
                  primary="Logout" 
                  primaryTypographyProps={{ fontSize: '12px' }}
                />
              </ListItemButton>
            </List>
          </Collapse>
        )}
      </Box>
    </Box>
  );
};

export default Sidebar;