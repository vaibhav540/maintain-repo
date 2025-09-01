import { v4 as uuidv4 } from 'uuid';

const initialState = {
  accountDetails: {},
  userRole: null, // Add user role to initial state
  isSidebarOpen: true,
  isFirstLoading: true,
  environment: 'development',
  activeTool: 'image',
};

const chatInitialState = {
  imageQuery: {
    chat: [],
    allChat: [],
    session_id: uuidv4(),
  },
  videoQuery: {
    chat: [],
    allChat: [],
    session_id: uuidv4(),
  },
  segment: "imageQuery", // default segment (camelCase to match app)
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_ACCOUNT_DETAILS":
      return {
        ...state,
        accountDetails: action.payload,
      };
    case "SET_USER_ROLE":
      return {
        ...state,
        userRole: action.payload,
      };
    case "SET_IS_SIDEBAR_OPEN":
      return {
        ...state,
        isSidebarOpen: action.payload,
      };
    case "SET_IS_FIRST_LOADING":
      return {
        ...state,
        isFirstLoading: action.payload,
      };
    case "SET_ENVIRONMENT":
      return {
        ...state,
        environment: action.payload,
      };
    case "SET_ACTIVE_TOOL":
      return {
        ...state,
        activeTool: action.payload,
      };
    case "SET_LOGOUT":
      return {
        ...state,
        accountDetails: null,
        userRole: null, // Clear user role on logout
        isFirstLoading: true
      };

    default:
      return state;
  }
};

export const chatReducer = (state = chatInitialState, action) => {
  const segment =
    action.segment ||
    state.segment ||
    "imageQuery"; // fallback to imageQuery

  switch (action.type) {
    case "SET_SEGMENT":
      return {
        ...state,
        segment: action.payload,
      };
    case "SET_SESSION_ID":
      return {
        ...state,
        [segment]: {
          ...state[segment],
          session_id: action.payload || uuidv4(),
        },
      };
       case "DELETE_SESSION":
      return {
        ...state,
        [segment]: {
          ...state[segment],
          allChat: state[segment].allChat.filter(msg => msg.session_id !== action.payload),
          chat: state[segment].chat[0]?.session_id === action.payload ? [] : state[segment].chat
        },
      };
    case "SET_CHAT":
      return {
        ...state,
        [segment]: {
          ...state[segment],
          chat: action.payload,
        },
      };
    case "SET_ALL_CHAT":
      return {
        ...state,
        [segment]: {
          ...state[segment],
          allChat: action.payload,
        },
      };
    case "SET_CHAT_LOGOUT":
      if (action.segment) {
        return {
          ...state,
          [action.segment]: {
            chat: [],
            allChat: [],
            session_id: uuidv4(),
          },
        };
      }
      // no segment provided -> clear both image & video queries (used on global logout)
      return {
        ...state,
        imageQuery: { chat: [], allChat: [], session_id: uuidv4() },
        videoQuery: { chat: [], allChat: [], session_id: uuidv4() },
        segment: "imageQuery",
      };
    case "SET_LOGOUT":
      return {
        ...state,
        imageQuery: { chat: [], allChat: [], session_id: uuidv4() },
        videoQuery: { chat: [], allChat: [], session_id: uuidv4() },
        segment: "imageQuery",
      };
    default:
      return state;
  }
};