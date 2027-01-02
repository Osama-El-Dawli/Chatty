import { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

export default function useMessages() {
  const [messages, setMessages] = useState([]);
  const me = useSelector(state => state.user);

  const sendMessage = useCallback(text => {
    const message = text.trim();
    if (!message) return;

    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text: message,
        time: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
        senderId: me.uid,
      },
    ]);
  }, []);

  return { messages, sendMessage };
}
