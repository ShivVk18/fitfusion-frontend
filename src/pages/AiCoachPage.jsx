import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { Input } from '../components/ui/Input';
import { Sparkles, Send, AlertTriangle, UserCheck, Dumbbell, TrendingUp, Utensils, ShieldCheck, Loader2 } from 'lucide-react';
import AiMessageItem from '../features/ai/AiMessageItem';
import AiGeneratorsPanel from '../features/ai/AiGeneratorsPanel';
import AiHistoryLogTable from '../features/ai/AiHistoryLogTable';

export const AiCoachPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Hello! I am your personal fitness coach. Ask me any question about your training program, progressive overload, nutrition macros, or recovery strategies.',
      suggestedActions: ['Analyze my progress', 'Generate 4-day workout split', 'Calculate meal macros'],
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeGeneratorAction, setActiveGeneratorAction] = useState(null);
  const [aiHistory, setAiHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchAiHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const fetchAiHistory = async () => {
    setHistoryLoading(true);
    try {
      const res = await api.get('/ai/history');
      if (res.data.success) {
        setAiHistory(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch AI history:', err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleSendMessage = async (customPrompt) => {
    if (!user?.isProfileSetup) {
      showToast('Please complete your profile biometrics before using your Fitness Coach.', 'warning');
      return;
    }

    const promptToSend = (customPrompt || inputMessage || '').trim();
    if (!promptToSend) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg = { id: userMsgId, sender: 'user', text: promptToSend };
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
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: aiData?.reply || 'Analysis complete.',
            suggestedActions: Array.isArray(aiData?.suggestedActions) ? aiData.suggestedActions : [],
          },
        ]);
        fetchAiHistory();
      }
    } catch (err) {
      const errorMsg = getFriendlyErrorMessage(err, "We couldn't process your message right now. Please try again.");
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: errorMsg,
          isError: true,
          failedPrompt: promptToSend,
          type: 'chat',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerQuickAI = async (endpoint, label) => {
    if (!user?.isProfileSetup) {
      showToast('Please complete your profile biometrics before generating recommendations.', 'warning');
      return;
    }

    setLoading(true);
    setActiveGeneratorAction(endpoint);

    // Switch to chat tab so output is visibly rendered
    if (activeTab !== 'chat') {
      setActiveTab('chat');
    }

    const userMsgId = `user-gen-${Date.now()}`;
    setMessages((prev) => [...prev, { id: userMsgId, sender: 'user', text: `Generate ${label}` }]);

    try {
      // Pass an empty payload object {} so Axios sets headers and Express parses body safely
      const res = await api.post(`/ai/${endpoint}`, {});
      if (res.data.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-gen-${Date.now()}`,
            sender: 'ai',
            text: `Here is your personalized ${label}:`,
            structuredData: res.data.data,
          },
        ]);
        fetchAiHistory();
      }
    } catch (err) {
      const errorMsg = getFriendlyErrorMessage(err, `We couldn't generate your ${label.toLowerCase()} right now. Please try again.`);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: errorMsg,
          isError: true,
          failedEndpoint: endpoint,
          failedLabel: label,
          type: 'generator',
        },
      ]);
    } finally {
      setLoading(false);
      setActiveGeneratorAction(null);
    }
  };

  const handleRetryMessage = useCallback((failedMsg) => {
    if (failedMsg.type === 'generator' && failedMsg.failedEndpoint) {
      handleTriggerQuickAI(failedMsg.failedEndpoint, failedMsg.failedLabel);
    } else if (failedMsg.failedPrompt) {
      handleSendMessage(failedMsg.failedPrompt);
    }
  }, []);

  const tabOptions = [
    { id: 'chat', label: 'Coach Chat' },
    { id: 'generators', label: 'Quick Plans & Actions' },
    { id: 'history', label: `History & Insights ${aiHistory.length > 0 ? `(${aiHistory.length})` : ''}` },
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
              <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">
                Please complete your age, weight, height, and fitness goals in your Profile before interacting with your Fitness Coach.
              </p>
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
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">
            Personal Coach
          </span>
          <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">
            Personal Fitness Coach
          </h1>
        </div>
        <Badge variant="accent">Intelligent Coach</Badge>
      </div>

      <Tabs tabs={tabOptions} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chat Stream */}
          <Card className="lg:col-span-2 flex flex-col h-[650px] p-0 overflow-hidden">
            <div className="p-4 border-b border-[#E8E6E2] dark:border-[#262626] bg-[#F7F6F3] dark:bg-[#262626] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles size={16} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                <span className="text-xs font-bold text-[#171717] dark:text-white uppercase tracking-wider font-heading">
                  Active Chat Session
                </span>
              </div>
              <span className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">
                {messages.length} {messages.length === 1 ? 'message' : 'messages'}
              </span>
            </div>

            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              {messages.map((msg, idx) => (
                <AiMessageItem
                  key={msg.id || idx}
                  msg={msg}
                  onActionClick={handleSendMessage}
                  onRetry={handleRetryMessage}
                />
              ))}

              {loading && (
                <div className="flex space-x-3 items-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] p-2">
                  <div className="w-8 h-8 rounded-full bg-[#171717] text-[#F7F6F3] flex items-center justify-center font-bold text-xs font-heading">
                    AI
                  </div>
                  <div className="flex items-center space-x-2">
                    <Loader2 size={14} className="animate-spin text-[#7B6A58] dark:text-[#C5B39E]" />
                    <span className="animate-pulse">Creating your personalized plan...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 sm:p-4 border-t border-[#E8E6E2] dark:border-[#262626] bg-white dark:bg-[#171717] flex items-center space-x-2"
            >
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={!user?.isProfileSetup || loading}
                placeholder={
                  !user?.isProfileSetup
                    ? 'Please complete Profile setup to chat...'
                    : 'Ask your coach about workouts, diet, or recovery...'
                }
                className="flex-1"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={loading && !activeGeneratorAction}
                disabled={!user?.isProfileSetup || !inputMessage.trim()}
              >
                <Send size={16} />
              </Button>
            </form>
          </Card>

          <AiGeneratorsPanel
            onTrigger={handleTriggerQuickAI}
            disabled={!user?.isProfileSetup}
            loading={loading}
            activeAction={activeGeneratorAction}
          />
        </div>
      )}

      {activeTab === 'generators' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#7B6A58]/15 text-[#7B6A58] flex items-center justify-center">
                <Dumbbell size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">
                  Workout Plan Generator
                </h3>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                  Generate a balanced training split based on current biometrics.
                </p>
              </div>
            </div>
            <Button
              variant="accent"
              size="md"
              className="w-full"
              isLoading={loading && activeGeneratorAction === 'workout-plan'}
              onClick={() => handleTriggerQuickAI('workout-plan', 'Workout Plan')}
              disabled={!user?.isProfileSetup || loading}
            >
              Generate Workout Plan
            </Button>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">
                  Progress & Plateau Analysis
                </h3>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                  Calculates weight trend velocity and suggests split adjustments.
                </p>
              </div>
            </div>
            <Button
              variant="accent"
              size="md"
              className="w-full"
              isLoading={loading && activeGeneratorAction === 'progress-analysis'}
              onClick={() => handleTriggerQuickAI('progress-analysis', 'Fitness Progress')}
              disabled={!user?.isProfileSetup || loading}
            >
              Run Progress Audit
            </Button>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
                <Utensils size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">
                  Targeted Nutrition Plan
                </h3>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                  Calculates custom macronutrient targets and meal schedules.
                </p>
              </div>
            </div>
            <Button
              variant="accent"
              size="md"
              className="w-full"
              isLoading={loading && activeGeneratorAction === 'diet-plan'}
              onClick={() => handleTriggerQuickAI('diet-plan', 'Meal Plan')}
              disabled={!user?.isProfileSetup || loading}
            >
              Generate Meal Plan
            </Button>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500/15 text-teal-600 flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#171717] dark:text-white font-heading">
                  CNS Readiness & Recovery
                </h3>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                  Evaluates sleep, fatigue scores, and active recovery modalities.
                </p>
              </div>
            </div>
            <Button
              variant="accent"
              size="md"
              className="w-full"
              isLoading={loading && activeGeneratorAction === 'recovery-advice'}
              onClick={() => handleTriggerQuickAI('recovery-advice', 'Recovery Advice')}
              disabled={!user?.isProfileSetup || loading}
            >
              Get Recovery Advice
            </Button>
          </Card>
        </div>
      )}

      {activeTab === 'history' && (
        <AiHistoryLogTable history={aiHistory} onRefresh={fetchAiHistory} />
      )}
    </div>
  );
};

export default AiCoachPage;
