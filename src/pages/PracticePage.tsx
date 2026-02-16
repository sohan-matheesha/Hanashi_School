import React, { useState } from 'react';
import { Mic, Video, MessageSquare, PhoneOff, Send, User } from 'lucide-react';

const Practice: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'voice' | 'chat'>('voice');
    const [messages, setMessages] = useState([
        { id: 1, user: 'Kasun', text: 'Konbanwa! How are you?', time: '10:00 PM' },
        { id: 2, user: 'Yuki (Tutor)', text: 'Konbanwa Kasun-san, genki desu ka?', time: '10:01 PM' },
    ]);
    const [inputText, setInputText] = useState('');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        setMessages([...messages, { id: Date.now(), user: 'Me', text: inputText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setInputText('');
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-indigo-japan mb-2 font-japanese">Practice</h1>
            <h2 className="text-xl text-gray-600 mb-6 font-sinhala">භාෂා පුහුණුව</h2>

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setActiveTab('voice')}
                    className={`px-6 py-2 rounded-full font-medium transition ${activeTab === 'voice' ? 'bg-indigo-japan text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Voice Practice 🎙️
                </button>
                <button
                    onClick={() => setActiveTab('chat')}
                    className={`px-6 py-2 rounded-full font-medium transition ${activeTab === 'chat' ? 'bg-indigo-japan text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Text Chat 💬
                </button>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden min-h-[500px] flex flex-col">
                {activeTab === 'voice' ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-900 text-white relative">
                        <div className="absolute top-4 right-4 bg-red-500 px-3 py-1 rounded-full animate-pulse text-xs font-bold">
                            LIVE
                        </div>

                        <div className="grid grid-cols-2 gap-8 w-full max-w-2xl mb-8">
                            {/* User 1 */}
                            <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center border-2 border-indigo-500 relative">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl font-bold">ME</div>
                                    <p>You</p>
                                </div>
                                <div className="absolute bottom-2 right-2">
                                    <Mic size={16} className="text-green-400" />
                                </div>
                            </div>
                            {/* User 2 */}
                            <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center relative">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-pink-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                                        <User size={40} />
                                    </div>
                                    <p>Yuki (Tutor)</p>
                                </div>
                                <div className="absolute bottom-2 right-2">
                                    <Mic size={16} className="text-green-400" />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <button className="p-4 bg-gray-700 rounded-full hover:bg-gray-600 transition"><Mic size={24} /></button>
                            <button className="p-4 bg-gray-700 rounded-full hover:bg-gray-600 transition"><Video size={24} /></button>
                            <button className="p-4 bg-red-600 rounded-full hover:bg-red-700 transition shadow-lg transform hover:scale-110"><PhoneOff size={24} /></button>
                            <button className="p-4 bg-gray-700 rounded-full hover:bg-gray-600 transition"><MessageSquare size={24} /></button>
                        </div>

                        <p className="mt-8 text-gray-400 text-sm">Connected: 05:23</p>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col h-[500px]">
                        <div className="bg-indigo-50 p-4 border-b">
                            <h3 className="font-bold text-indigo-900">Community Chat Room - Kyoto</h3>
                            <p className="text-xs text-indigo-600">32 Online</p>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto space-y-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.user === 'Me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] rounded-2xl p-3 ${msg.user === 'Me' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                                        <p className="text-xs opacity-70 mb-1">{msg.user}</p>
                                        <p>{msg.text}</p>
                                        <p className="text-[10px] text-right mt-1 opacity-60">{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSend} className="p-4 border-t bg-gray-50 flex gap-2">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <button type="submit" className="p-2 bg-indigo-japan text-white rounded-full hover:bg-indigo-900 transition">
                                <Send size={20} />
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Practice;
