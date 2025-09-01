// hooks/useChat.js
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setAllChat,
  setChat,
  setIsFirstLoading,
  setSessionID,
      deleteSession
} from "../redux/actions";
import { v4 as uuidv4 } from 'uuid';

const useChat = (segment = "imageQuery") => {
  const dispatch = useDispatch();
  const chatState = useSelector((state) => state.chat[segment]);
  const allChatData = chatState?.allChat || [];
  const currentChat = chatState?.chat || [];
  const currentSessionId = chatState?.session_id;

  const addMessage = (messages) => {
    dispatch(setChat(messages, segment));
  };

  const addMessageToChat = (message) => {
    const messageWithSession = {
      ...message,
      session_id: currentSessionId,
      created_on: new Date().toISOString(),
    };
    // Skip adding to recent/allChat for uploads or image training ops
    if (messageWithSession.meta_skip_recent) {
      return;
    }
    const isDuplicate = allChatData.some(
      (msg) =>
        msg.input_prompt === messageWithSession.input_prompt &&
        msg.session_id === messageWithSession.session_id
    );
    if (!isDuplicate) {
      dispatch(setAllChat([...allChatData, messageWithSession], segment));
    }
  };

  const deleteSessionAction = (sessionId) => {
    dispatch(deleteSession(sessionId, segment));
    if (sessionId === currentSessionId) {
      startNewChat();
    }
  };

  const clearMessages = () => {
    dispatch(setChat([], segment));
  };

  const startNewChat = () => {
    // Do not re-archive current chat into allChat here.
    // Messages are already pushed to allChat via addMessageToChat when they are created.
    // Re-adding them would cause duplicates in recent searches.
    clearMessages();
    dispatch(setSessionID(uuidv4(), segment));
    dispatch(setIsFirstLoading(true));
  };

  return {
    addMessage,
    addMessageToChat,
    clearMessages,
    startNewChat,
    deleteSessionAction,
    allChatData,
    currentChat,
    currentSessionId,
  };
};

export default useChat;
