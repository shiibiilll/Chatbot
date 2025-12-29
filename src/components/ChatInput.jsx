import { useState } from 'react';
import LoadingImage from '../assets/loading-spinner.gif';
import {Chatbot} from 'supersimpledev';
import dayjs from 'dayjs';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  };

  async function sendMessage() {
    if(isLoading || inputText === '') {
      return;
    }

    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ];

    setChatMessages([
      ...newChatMessages,
      {
        message: <img 
          src={LoadingImage}
          className="loading-image" 
        />,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]);

    setInputText('');

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]);

    setIsLoading(false);
  };

  function handleKeyDown(event){
    if(event.key === 'Enter') {
      sendMessage();
    } else if(event.key === 'Escape') {
      setInputText('');
    }
  };

  function clearMessages() {
    setChatMessages([]);
  }

  return (
    <div
      className="chat-input-container"
    >
      <input
        className="message-input"
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={handleKeyDown}
      />
      <button
        onClick={sendMessage}
        className="send-button">
          Send
      </button>
      <button 
        className='clear-button'
        onClick={clearMessages}>
        Clear
      </button>
    </div>
  );
};