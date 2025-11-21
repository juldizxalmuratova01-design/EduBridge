import React, { useState } from 'react';
import { Send, Zap, BookOpen, Languages, Loader2, Image as ImageIcon } from 'lucide-react';
import { sendChatMessage, generateVisualContent } from '../services/geminiService';

type Tab = 'fast-ai' | 'study-buddy' | 'mnemonics';

const AiTutor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('fast-ai');

  // --- Fast AI (Chat) State ---
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: string; content: string; sources?: any[] }[]>([
    { role: 'model', content: 'Hello! I am Fast AI. Ask me any question about your studies!' }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // --- Study Buddy State ---
  const [topicInput, setTopicInput] = useState('');
  const [studyContent, setStudyContent] = useState<{ text: string; image: string | null } | null>(null);
  const [isStudyLoading, setIsStudyLoading] = useState(false);

  // --- Mnemonics State ---
  const [mnemonicsInput, setMnemonicsInput] = useState('');
  const [mnemonicContent, setMnemonicContent] = useState<{ text: string; image: string | null } | null>(null);
  const [isMnemonicLoading, setIsMnemonicLoading] = useState(false);

  // --- 1. Fast AI Logic ---
  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsChatLoading(true);

    try {
      const { text, groundingChunks } = await sendChatMessage(
        chatHistory.map(h => ({ role: h.role === 'model' ? 'model' : 'user', content: h.content })),
        userMsg
      );
      setChatHistory(prev => [...prev, { role: 'model', content: text, sources: groundingChunks }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'model', content: 'Sorry, I encountered an error.' }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // --- 2. Study Buddy Logic ---
  const handleStudyBuddy = async () => {
    if (!topicInput.trim()) return;
    setIsStudyLoading(true);
    setStudyContent(null);
    
    const prompt = `Explain the school subject topic: "${topicInput}". Provide a clear, excellent, and simple explanation suitable for a student. Also generate a high-quality 3D render illustration that visually explains this concept perfectly.`;

    try {
        const result = await generateVisualContent(prompt);
        setStudyContent(result);
    } catch (e) {
        console.error(e);
    } finally {
        setIsStudyLoading(false);
    }
  };

  // --- 3. Mnemonics Logic ---
  const handleMnemonics = async () => {
    if (!mnemonicsInput.trim()) return;
    setIsMnemonicLoading(true);
    setMnemonicContent(null);

    const prompt = `I need to remember these foreign words: "${mnemonicsInput}". Create a creative mnemonic story to help me remember them. Explain the mnemonic textually, and generate a surreal, creative image that visually depicts this mnemonic story to aid memory.`;

    try {
        const result = await generateVisualContent(prompt);
        setMnemonicContent(result);
    } catch (e) {
        console.error(e);
    } finally {
        setIsMnemonicLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-[600px] flex flex-col">
      {/* Header / Tabs */}
      <div className="bg-gray-50 p-2 border-b flex space-x-2 overflow-x-auto">
        {[
            { id: 'fast-ai', icon: Zap, label: 'Fast AI' },
            { id: 'study-buddy', icon: BookOpen, label: 'Study Buddy' },
            { id: 'mnemonics', icon: Languages, label: 'Mnemonics' },
        ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0 ${
                    activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border'
                }`}
            >
                <tab.icon size={16} className="mr-2" />
                {tab.label}
            </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-y-auto bg-slate-50 relative">
        
        {/* FAST AI TAB */}
        {activeTab === 'fast-ai' && (
            <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                    {chatHistory.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                            <div className={`max-w-[85%] p-3 rounded-2xl ${
                                msg.role === 'user' 
                                ? 'bg-blue-600 text-white rounded-br-none' 
                                : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                            }`}>
                                {msg.content}
                            </div>
                            {msg.sources && msg.sources.length > 0 && (
                                <div className="mt-1 text-xs text-gray-500 max-w-[85%] flex flex-wrap gap-2">
                                    <span>Sources:</span>
                                    {msg.sources.map((src: any, i: number) => {
                                        const uri = src.web?.uri || src.web?.url;
                                        const title = src.web?.title || "Link";
                                        return uri ? (
                                            <a key={i} href={uri} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate max-w-[150px]">
                                                {title}
                                            </a>
                                        ) : null;
                                    })}
                                </div>
                            )}
                        </div>
                    ))}
                    {isChatLoading && <div className="text-gray-400 text-sm animate-pulse flex items-center"><Loader2 className="animate-spin mr-2 h-3 w-3" /> Fast AI is thinking...</div>}
                </div>
                <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border shadow-sm">
                    <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                        placeholder="Ask a question..."
                        className="flex-1 outline-none p-2 text-gray-700"
                    />
                    <button 
                        onClick={handleSendChat} 
                        disabled={isChatLoading}
                        className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        )}

        {/* STUDY BUDDY TAB */}
        {activeTab === 'study-buddy' && (
            <div className="h-full flex flex-col space-y-4">
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Topic Explorer</h3>
                    <p className="text-sm text-gray-500 mb-4">Enter a school subject (e.g., "Photosynthesis", "Pythagorean Theorem"). I will explain it with a 3D image.</p>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            value={topicInput}
                            onChange={(e) => setTopicInput(e.target.value)}
                            placeholder="Enter topic..."
                            className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button 
                            onClick={handleStudyBuddy}
                            disabled={isStudyLoading || !topicInput}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center"
                        >
                            {isStudyLoading ? <Loader2 className="animate-spin" /> : 'Explain'}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto rounded-xl bg-white border border-gray-200 p-4 shadow-inner">
                    {studyContent ? (
                        <div className="space-y-4">
                            {studyContent.image && (
                                <div className="w-full rounded-lg overflow-hidden shadow-md border">
                                    <img src={studyContent.image} alt="3D Explanation" className="w-full h-auto object-cover" />
                                </div>
                            )}
                             <div className="prose text-gray-700 text-sm">
                                {studyContent.text}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <BookOpen size={48} className="mb-2 opacity-20" />
                            <p>Explanation will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* MNEMONICS TAB */}
        {activeTab === 'mnemonics' && (
            <div className="h-full flex flex-col space-y-4">
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Memory Helper</h3>
                    <p className="text-sm text-gray-500 mb-4">Enter 3 to 10 foreign words. I'll create a creative story and image to help you remember them.</p>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            value={mnemonicsInput}
                            onChange={(e) => setMnemonicsInput(e.target.value)}
                            placeholder="e.g., Gato, Perro, Casa"
                            className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button 
                            onClick={handleMnemonics}
                            disabled={isMnemonicLoading || !mnemonicsInput}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 flex items-center"
                        >
                             {isMnemonicLoading ? <Loader2 className="animate-spin" /> : 'Generate'}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto rounded-xl bg-white border border-gray-200 p-4 shadow-inner">
                     {mnemonicContent ? (
                        <div className="space-y-4">
                            {mnemonicContent.image && (
                                <div className="w-full rounded-lg overflow-hidden shadow-md border">
                                    <img src={mnemonicContent.image} alt="Mnemonic Visualization" className="w-full h-auto object-cover" />
                                </div>
                            )}
                             <div className="prose text-gray-700 text-sm whitespace-pre-wrap">
                                {mnemonicContent.text}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <Languages size={48} className="mb-2 opacity-20" />
                            <p>Mnemonic visualization will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default AiTutor;
