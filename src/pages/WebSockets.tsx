import { useState, useEffect, useRef } from 'react';

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  time: string;
}

export default function WebSockets() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [connected, setConnected] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // We mock a WebSocket using intervals since we don't have a real WS server here.
  // But from a testing perspective, the DOM behavior is identical to WebSockets pushing data.
  const connectionRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const connect = () => {
    setConnected(true);
    setMessages([{ id: Date.now(), user: 'System', text: 'Connected to Live Chat Server.', time: new Date().toLocaleTimeString() }]);
    
    // Server starts sending random messages asynchronously
    connectionRef.current = setInterval(() => {
      const bots = ['SupportBot', 'QA_Ninja', 'AutoTester_99'];
      const phrases = ['How is the testing going?', 'All systems operational.', 'I found a bug!', 'Waiting for inputs...'];
      
      const newMsg: ChatMessage = {
        id: Date.now(),
        user: bots[Math.floor(Math.random() * bots.length)],
        text: phrases[Math.floor(Math.random() * phrases.length)],
        time: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, newMsg]);
    }, 4500); // New message every 4.5s
  };

  const disconnect = () => {
    setConnected(false);
    if (connectionRef.current) clearInterval(connectionRef.current);
    setMessages(prev => [...prev, { id: Date.now(), user: 'System', text: 'Disconnected.', time: new Date().toLocaleTimeString() }]);
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    
    const newMsg: ChatMessage = {
      id: Date.now(),
      user: 'You',
      text: inputVal,
      time: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInputVal('');
  };

  useEffect(() => {
    return () => {
      if (connectionRef.current) clearInterval(connectionRef.current);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="websocket-title">Real-time WebSockets</h2>
        <p className="text-slate-600 mb-6">Test asynchronous DOM updates that happen completely outside of user action.</p>

        <div className="flex gap-2 mb-6">
          {!connected ? (
            <button 
              onClick={connect}
              data-testid="ws-connect-btn"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded shadow-sm transition"
            >
              Connect to Server
            </button>
          ) : (
            <button 
              onClick={disconnect}
              data-testid="ws-disconnect-btn"
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded shadow-sm transition"
            >
              Disconnect
            </button>
          )}
          <div className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">Status:</span>
            <span className="flex items-center gap-2 text-sm font-bold">
              {connected ? (
                <><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> <span className="text-emerald-700" data-testid="ws-status">LIVE</span></>
              ) : (
                <><span className="w-2 h-2 rounded-full bg-slate-300"></span> <span className="text-slate-500" data-testid="ws-status">OFFLINE</span></>
              )}
            </span>
          </div>
        </div>

        {/* Chat Box */}
        <div className="border border-slate-300 rounded-lg overflow-hidden flex flex-col h-[350px] bg-slate-50">
          <div className="flex-1 overflow-y-auto p-4 space-y-3" data-testid="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.user === 'You' ? 'items-end' : 'items-start'}`} data-testid={`message-${msg.user}`}>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-700">{msg.user}</span>
                  <span className="text-[10px] text-slate-400">{msg.time}</span>
                </div>
                <div className={`px-3 py-2 rounded-lg max-w-[80%] text-sm ${
                  msg.user === 'System' ? 'bg-slate-200 text-slate-600 italic font-medium w-full text-center' :
                  msg.user === 'You' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-800'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          
          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-slate-300 flex gap-2">
            <input 
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={!connected}
              data-testid="chat-input"
              placeholder="Type message..."
              className="flex-1 px-3 py-2 border border-slate-300 rounded outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
            />
            <button 
              type="submit"
              disabled={!connected}
              data-testid="chat-send-btn"
              className="px-4 py-2 bg-indigo-600 text-white rounded font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              Send
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
