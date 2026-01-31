import React, { useState, useRef, useEffect } from 'react';
import { Mic, Sparkles, Activity, Volume2, Loader2, Info } from 'lucide-react';
import { getEmotionalSupport } from '@/services/geminiService';
import { ChatMessage } from '../../types';
import { Navbar } from '@/components/landing/Navbar';

type AgentState = 'idle' | 'listening' | 'thinking' | 'responding';

const AIAgent: React.FC = () => {
  const [agentState, setAgentState] = useState<AgentState>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        "Hi. I’m Mentis. You don’t need to rush. When you’re ready, I’m here to listen.",
      timestamp: new Date()
    }
  ]);
  const [transcription, setTranscription] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, transcription]);

  // 🔥 PYTHON BACKEND CALL (VERCEL SERVERLESS)
  const triggerCallAPI = async () => {
    try {
      const response = await fetch('https://mentis-two.vercel.app/api/call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone_number: '+919110372269' // replace later with dynamic value
        })
      });

      const data = await response.json();
      console.log('Python API response:', data);
    } catch (error) {
      console.error('Call API failed:', error);
    }
  };

  const toggleListening = async () => {
    if (agentState === 'idle') {
      setAgentState('listening');
      setTranscription('');

      // Simulated live speech
      setTimeout(() => {
        setTranscription("Lately, I've been feeling like I'm falling behind...");
      }, 1500);

      // Final speech result
      setTimeout(() => {
        handleStopListening(
          "Lately, I've been feeling like I'm falling behind everyone else, and it's making me feel really anxious every morning."
        );
      }, 4500);
    } else {
      setAgentState('idle');
    }
  };

  const handleStopListening = async (finalText: string) => {
    setAgentState('thinking');

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: finalText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setTranscription('');

    // 🔥 TRIGGER PYTHON CODE (NON-BLOCKING)
    triggerCallAPI();

    const history = messages.slice(-4).map(m => ({
      role: m.role,
      content: m.content
    }));

    const responseText = await getEmotionalSupport(finalText, history);

    setAgentState('responding');

    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content:
        responseText ||
        "I hear you. Feeling left behind can quietly drain you. Let’s sit with that together.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMsg]);

    setTimeout(() => {
      setAgentState('idle');
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-indigo-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative">

        {/* STATE INDICATOR */}
        <div className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur border shadow-sm text-xs font-semibold tracking-wide">
          {agentState === 'listening' && (
            <Activity size={14} className="text-rose-500 animate-pulse" />
          )}
          {agentState === 'thinking' && (
            <Loader2 size={14} className="text-amber-500 animate-spin" />
          )}
          {agentState === 'idle' && (
            <Sparkles size={14} className="text-indigo-500" />
          )}
          <span className="uppercase text-[10px] text-slate-600">
            {agentState === 'idle'
              ? 'Mentis is with you'
              : agentState === 'listening'
              ? 'Listening'
              : agentState === 'thinking'
              ? 'Reflecting'
              : 'Speaking'}
          </span>
        </div>

        {/* CHARACTER */}
        <div className="relative w-72 h-[26rem] flex items-end justify-center">
          <img
            src="https://i.ibb.co/m0fG9H7/6e58f278-831e-451e-8e81-2cc563c6210f.png"
            alt="Mentis"
            className={`w-full h-full object-contain transition-transform duration-1000 ${
              agentState === 'listening' ? 'scale-105' : ''
            }`}
          />

          {agentState === 'responding' && (
            <div className="absolute bottom-[38%] w-6 h-2 bg-[#3a261a] rounded-full animate-pulse" />
          )}
        </div>

        {/* MIC BUTTON */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            onClick={toggleListening}
            disabled={agentState === 'thinking' || agentState === 'responding'}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all ${
              agentState === 'listening'
                ? 'bg-rose-500 text-white scale-110'
                : 'bg-white text-indigo-600 hover:scale-105'
            } disabled:opacity-40`}
          >
            {agentState === 'listening' ? (
              <Activity size={30} />
            ) : (
              <Mic size={30} />
            )}
          </button>

          <span className="text-[11px] uppercase tracking-widest text-slate-500">
            {agentState === 'listening' ? 'Listening…' : 'Tap to speak'}
          </span>
        </div>

        {/* LIVE TRANSCRIPTION */}
        {transcription && (
          <div className="mt-6 max-w-lg text-center italic text-slate-600 bg-white/60 backdrop-blur px-6 py-3 rounded-2xl shadow">
            “{transcription}”
          </div>
        )}

        {/* AI RESPONSE */}
        {messages.length > 0 && agentState !== 'listening' && (
          <div className="mt-10 max-w-xl bg-indigo-600 text-white px-6 py-4 rounded-3xl shadow-lg">
            <p className="leading-relaxed">
              {messages[messages.length - 1].content}
            </p>
            <div className="flex items-center gap-2 mt-2 text-indigo-200 text-xs uppercase tracking-wider">
              <Volume2 size={12} /> Mentis
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="py-4 flex items-center justify-center gap-2 text-[10px] text-slate-400 opacity-60">
        <Info size={12} />
        Secure • Voice-first • Private
      </div>
    </div>
  );
};

export default AIAgent;
