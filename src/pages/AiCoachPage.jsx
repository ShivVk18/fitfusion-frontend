import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { Input } from '../components/ui/Input';
import { Sparkles, Send, AlertTriangle, UserCheck } from 'lucide-react';
import AiMessageItem from '../features/ai/AiMessageItem';
import AiGeneratorsPanel from '../features/ai/AiGeneratorsPanel';



export const AiCoachPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your personal AI fitness coach. Ask me any question about your training program, progressive overload, nutrition macros, or recovery strategies.',
      suggestedActions: ['Analyze my progress', 'Generate 4-day workout split', 'Calculate meal macros'],
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiHistory, setAiHistory] = useState([]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchAiHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchAiHistory = async () => {
    try {
      const res = await api.get('/ai/history');
      if (res.data.success) {
        setAiHistory(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (customPrompt) => {
    if (!user?.isProfileSetup) {
      showToast('Please complete your profile biometrics before using the AI Fitness Coach.', 'warning');
      return;
    }

    const promptToSend = customPrompt || inputMessage;
    if (!promptToSend.trim()) return;

    const userMsg = { sender: 'user', text: promptToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputMessage('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: promptToSend });
      if (res.data.success) {
        const aiData = res.data.data;
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: aiData.reply || 'Analysis complete.',
            suggestedActions: aiData.suggestedActions || [],
          },
        ]);
        fetchAiHistory();
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: err.response?.data?.message || 'Sorry, I encountered an issue connecting to the AI service.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerQuickAI = async (endpoint, label) => {
    if (!user?.isProfileSetup) {
      showToast('Please complete your profile biometrics before running AI generators.', 'warning');
      return;
    }

    setLoading(true);
    setMessages((prev) => [...prev, { sender: 'user', text: `Generate ${label}` }]);

    try {
      const res = await api.post(`/ai/${endpoint}`);
      if (res.data.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `Here is your generated ${label}:`,
            structuredData: res.data.data,
          },
        ]);
        fetchAiHistory();
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: err.response?.data?.message || `Failed to generate ${label}.` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const tabOptions = [
    { id: 'chat', label: 'Interactive AI Chat' },
    { id: 'generators', label: 'Quick AI Generators' },
  ];

  return (
    <div className="space-y-8 font-body">
      {/* Profile Setup Protection Warning Banner */}
      {!user?.isProfileSetup && (
        <div className="p-4 bg-[#8C6A66]/10 border border-[#8C6A66]/30 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-xs text-[#171717] dark:text-white">
            <div className="w-8 h-8 rounded-xl bg-[#8C6A66] text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm text-[#8C6A66] font-heading">Profile Setup Required</p>
              <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">Please complete your age, weight, height, and fitness goals in your Profile before interacting with the AI Coach.</p>
            </div>
          </div>
          <Link to="/profile">
            <Button variant="accent" size="sm">
              <UserCheck size={16} /> Complete Profile Now
            </Button>
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E6E2] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">AI Assistant</span>
          <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">Autonomous AI Fitness Coach</h1>
        </div>
        <Badge variant="accent">Autonomous AI Assistant</Badge>
      </div>

      <Tabs tabs={tabOptions} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chat Stream */}
          <Card className="lg:col-span-2 flex flex-col h-[600px] p-0 overflow-hidden">
            <div className="p-4 border-b border-[#E8E6E2] dark:border-[#262626] bg-[#F7F6F3] dark:bg-[#262626] flex items-center space-x-2">
              <Sparkles size={16} className="text-[#7B6A58] dark:text-[#C5B39E]" />
              <span className="text-xs font-bold text-[#171717] dark:text-white uppercase tracking-wider font-heading">Active Chat Session</span>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg, idx) => (
                <AiMessageItem key={idx} msg={msg} onActionClick={handleSendMessage} />
              ))}
              {loading && (
                <div className="flex space-x-3 items-center text-xs text-[#6B6B6B]">
                  <div className="w-8 h-8 rounded-full bg-[#171717] text-[#F7F6F3] flex items-center justify-center font-bold text-xs font-heading">
                    AI
                  </div>
                  <span className="animate-pulse">Thinking & evaluating parameters...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-4 border-t border-[#E8E6E2] dark:border-[#262626] bg-white dark:bg-[#171717] flex items-center space-x-2"
            >
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={!user?.isProfileSetup}
                placeholder={!user?.isProfileSetup ? 'Please complete Profile setup to chat...' : 'Ask your AI trainer about workouts, diet, or progressive overload...'}
                className="flex-1"
              />
              <Button type="submit" variant="primary" size="md" isLoading={loading} disabled={!user?.isProfileSetup}>
                <Send size={16} />
              </Button>
            </form>
          </Card>

          <AiGeneratorsPanel onTrigger={handleTriggerQuickAI} disabled={!user?.isProfileSetup} />
        </div>
      )}

      {activeTab === 'generators' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">Workout Plan Synthesizer</h3>
            <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Generate a balanced training split based on current biometrics.</p>
            <Button variant="accent" size="md" onClick={() => handleTriggerQuickAI('workout-plan', 'Workout Plan')} disabled={!user?.isProfileSetup}>
              Generate Protocol
            </Button>
          </Card>

          <Card className="space-y-4">
            <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">Progress & Plateau Analysis</h3>
            <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Calculates weight trend velocity and suggests split adjustments.</p>
            <Button variant="accent" size="md" onClick={() => handleTriggerQuickAI('progress-analysis', 'Progress Analysis')} disabled={!user?.isProfileSetup}>
              Run Progress Audit
            </Button>
          </Card>
        </div>
      )}

    </div>
  );
};

export default AiCoachPage;
