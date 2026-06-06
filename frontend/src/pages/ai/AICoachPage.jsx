import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';

const QUICK_PROMPTS = [
  { label: 'Post-workout meal?', text: 'What should I eat after my workout today?' },
  { label: 'Creatine timing?',   text: 'When is the best time to take creatine?' },
  { label: 'Chest tip',          text: 'Give me one tip to improve my chest workout' },
  { label: 'Goal check',         text: 'Am I on track for my fitness goal?' },
  { label: 'Budget meal idea',   text: 'Suggest a high-protein meal under ₹50' },
  { label: 'Plateau help',       text: 'I feel stuck and not making progress. Help!' },
];

export function AICoachPage({ profile, metrics }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hey ${profile.name || 'Warrior'}! 💪 I'm your GYMOS AI Coach.\n\nHere's your quick snapshot:\n• Goal: ${metrics?.goalLabel || 'Muscle Gain'}\n• Daily target: ${metrics?.targetCals || 2400} kcal\n• Protein: ${metrics?.protein || 160}g/day\n• Experience: ${profile.experience}\n\nAsk me anything about workouts, nutrition, supplements, or recovery!`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const systemPrompt = `You are GYMOS AI Coach, an elite fitness and nutrition AI.
User: ${profile.age}yo ${profile.gender}, ${profile.weight}kg, ${profile.height}cm, ${profile.experience} experience
Goal: ${metrics?.goalLabel}. Diet: ${profile.foodPreference}. Budget: ₹${profile.budget}/day
Metrics: BMR ${metrics?.bmr}, TDEE ${metrics?.tdee}, Target ${metrics?.targetCals} kcal
Protein ${metrics?.protein}g, Carbs ${metrics?.carbs}g, Fats ${metrics?.fats}g, Water ${metrics?.water}L

Be concise (under 150 words), practical, motivating. Use Indian food context. Emojis sparingly.
For supplements always add "consult a professional" note. Never give unsafe advice.`;

  const sendMessage = async (text) => {
    const msgText = text || input.trim();
    if (!msgText || loading) return;

    const userMsg = { role: 'user', content: msgText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = [...messages, userMsg]
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role, content: m.content }));

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: systemPrompt,
          messages: apiMessages,
        }),
      });

      const data = await res.json();
      const reply = data.content?.[0]?.text || "I'm here to help! Could you rephrase your question?";
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } catch {
      // Fallback responses
      const fallbacks = {
        workout: `For ${profile.experience} level, focus on compound lifts first — bench, squat, deadlift. Progressive overload is the key: add small weight each session. Keep rest periods 60–90 seconds for hypertrophy. 💪`,
        protein: `With ${profile.weight}kg bodyweight, aim for ${metrics?.protein}g protein/day. Spread across ${Math.ceil((metrics?.protein || 160) / 40)} meals. Best sources for your diet: ${profile.foodPreference === 'veg' ? 'paneer, soya chunks, dal, Greek yogurt' : 'chicken, eggs, fish, whey'}. 🥩`,
        creatine: `Take 5g creatine daily at any consistent time. No loading needed. Drink an extra 500ml water. You'll notice strength gains in 2–3 weeks. Always consult a healthcare professional. ⚡`,
        default: `Based on your ${metrics?.goalLabel} goal: Stay consistent with ${metrics?.targetCals} kcal and ${metrics?.protein}g protein. Progressive overload + adequate sleep are your two biggest levers. You've got this! 💪`,
      };
      const key = msgText.toLowerCase().includes('creatine') ? 'creatine' : msgText.toLowerCase().includes('protein') ? 'protein' : msgText.toLowerCase().includes('workout') || msgText.toLowerCase().includes('exercise') ? 'workout' : 'default';
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: fallbacks[key],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)] animate-fadeIn">
      {/* AI Header */}
      <div className="flex items-center gap-3 p-3 mb-3 rounded-2xl border border-[var(--gym-blue)]/20 bg-gradient-to-br from-[var(--gym-blue)]/10 to-[var(--gym-purple)]/5">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--gym-blue)] to-[var(--gym-purple)] flex items-center justify-center font-syne font-bold text-sm text-white flex-shrink-0">G</div>
        <div>
          <p className="font-syne text-sm font-semibold">GYMOS AI Coach</p>
          <p className="text-[11px] text-[var(--gym-green)]">● Online — Powered by Claude AI</p>
        </div>
        <Badge variant="blue" size="xs" className="ml-auto">Claude</Badge>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%]`}>
                <div className={`px-3 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[var(--gym-accent)] text-white rounded-br-sm'
                    : 'bg-[var(--gym-card)] border border-[var(--gym-border)] rounded-bl-sm'
                }`}>
                  {msg.content}
                </div>
                <p className={`text-[9px] text-[var(--gym-dim)] mt-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>{msg.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-[var(--gym-card)] border border-[var(--gym-border)] rounded-2xl rounded-bl-sm px-4 py-3">
              <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
        {QUICK_PROMPTS.map(q => (
          <button
            key={q.label}
            onClick={() => sendMessage(q.text)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs border border-[var(--gym-border)] bg-[var(--gym-surface)] text-[var(--gym-muted)] hover:text-[var(--gym-text)] hover:border-[var(--gym-accent)]/40 transition-all"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about workouts, meals, supplements..."
          className="gym-input flex-1 px-4 py-3 text-sm"
          disabled={loading}
        />
        <button
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          className="w-11 h-11 bg-[var(--gym-blue)] text-white rounded-xl flex items-center justify-center text-lg transition-opacity disabled:opacity-40 hover:opacity-85 flex-shrink-0"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
