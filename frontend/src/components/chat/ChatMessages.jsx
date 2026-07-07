import  { useEffect, useRef } from 'react';
import './ChatMessages.css';


const ChatMessages = ({ messages, isSending }) => {
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages.length, isSending]);
  return (
    <div className="messages mt-10" aria-live="polite">
      {messages.map((m,index) => (
        <div key={index} className={`msg msg-${m.type}`}>
          {/* <div className="msg-role bg-red-400" aria-hidden="true">{m.type === 'user' ? 'You' : 'AI'}</div> */}
          <div className={`${m.type === 'user' ? 'bg-[#2A2A2A]!' : '#2A2A2A'} msg-bubble `}>{m.content} </div>
         
        </div>
      ))}
      {isSending && (
        <div className="msg msg-ai pending">
          <div className="msg-role" aria-hidden="true">AI</div>
          <div className="msg-bubble typing-dots" aria-label="AI is typing">
            <span/><span/><span/>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatMessages;