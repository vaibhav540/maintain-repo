import { v4 as uuidv4 } from 'uuid';

export const setAccountDetails = (account) => {
  return {
    type: "SET_ACCOUNT_DETAILS",
    payload: account,
  };
};

export const setUserRole = (role) => {
  return {
    type: "SET_USER_ROLE",
    payload: role,
  };
};

export const DELETE_SESSION = 'DELETE_SESSION';

export const deleteSession = (sessionId, segment) => ({
  type: DELETE_SESSION,
  payload: sessionId,
  segment,
});

export const setIsSidebarOpen = (isSidebarOpen) => {
  return {
    type: "SET_IS_SIDEBAR_OPEN",
    payload: isSidebarOpen,
  };
};
export const setIsFirstLoading = (isFirstLoading) => {
  return {
    type: "SET_IS_FIRST_LOADING",
    payload: isFirstLoading,
  };
};
export const setSessionID = (sessionID, segment) => ({
  type: "SET_SESSION_ID",
  payload: sessionID || uuidv4(),
  segment,
});

export const setSegment = (segment) => ({
  type: "SET_SEGMENT",
  payload: segment,
});

export const setChat = (chat, segment) => ({
  type: "SET_CHAT",
  payload: chat,
  segment,
});

export const setAllChat = (allChat, segment) => ({
  type: "SET_ALL_CHAT",
  payload: allChat,
  segment,
});

export const setLogout = () => {
  return {
    type: "SET_LOGOUT",
  };
};
export const setChatLogout = (segment) => ({
  type: "SET_CHAT_LOGOUT",
  segment,
});

export const setEnvironment = (environment) => {
  return {
    type: "SET_ENVIRONMENT",
    payload: environment,
  };
};

// Track the active tool (image | video | image-training) to drive Sidebar behavior
export const setActiveTool = (tool) => {
  return {
    type: "SET_ACTIVE_TOOL",
    payload: tool,
  };
};