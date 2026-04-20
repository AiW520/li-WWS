import { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { sendMessage } from '../api';

export default function ChatWindow() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (text) => {
        setMessages(prev => [...prev, { text, isUser: true }]);
        setLoading(true);

        try {
            const res = await sendMessage(text);
            setMessages(prev => [...prev, { 
                text: res.answer || '暂无回答', 
                isUser: false,
                sources: res.sources || []
            }]);
        } catch (err) {
            setMessages(prev => [...prev, { 
                text: '请求失败，请检查后端是否运行', 
                isUser: false 
            }]);
        }

        setLoading(false);
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        }}>
            {/* 顶部导航 */}
            <div style={{
                padding: '20px 30px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                    }}>
                        🔗
                    </div>
                    <div>
                        <h1 style={{ 
                            margin: 0, 
                            color: '#fff', 
                            fontSize: '20px',
                            fontWeight: 600
                        }}>
                            ChainMind
                        </h1>
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '6px',
                            marginTop: '2px'
                        }}>
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#10b981'
                            }} />
                            <span style={{ 
                                color: 'rgba(255, 255, 255, 0.6)', 
                                fontSize: '12px' 
                            }}>
                                deepseek-coder 6.7B
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 消息区域 */}
            <div style={{ 
                flex: 1, 
                overflowY: 'auto', 
                padding: '20px 30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
            }}>
                {messages.length === 0 && (
                    <div style={{ 
                        display: 'flex', 
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 1,
                        textAlign: 'center'
                    }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '36px',
                            marginBottom: '20px'
                        }}>
                            🤖
                        </div>
                        <h2 style={{ 
                            color: '#fff', 
                            margin: '0 0 8px',
                            fontSize: '24px',
                            fontWeight: 600
                        }}>
                            欢迎使用 ChainMind
                        </h2>
                        <p style={{ 
                            color: 'rgba(255, 255, 255, 0.5)', 
                            margin: 0,
                            fontSize: '14px'
                        }}>
                            一个基于本地大模型的区块链知识助手
                        </p>
                        
                        {/* 快捷提示 */}
                        <div style={{ 
                            display: 'flex', 
                            gap: '10px',
                            marginTop: '30px',
                            flexWrap: 'wrap',
                            justifyContent: 'center'
                        }}>
                            {['什么是区块链？', '共识机制有哪些？', 'Solidity 入门'].map((tip) => (
                                <div 
                                    key={tip}
                                    onClick={() => handleSend(tip)}
                                    style={{
                                        padding: '8px 16px',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '20px',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        fontSize: '13px',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = 'rgba(102, 126, 234, 0.3)';
                                        e.target.style.borderColor = 'rgba(102, 126, 234, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                    }}
                                >
                                    {tip}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {messages.map((msg, i) => (
                    <ChatMessage key={i} message={msg.text} isUser={msg.isUser} />
                ))}
                
                {loading && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '16px 20px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '16px',
                        maxWidth: '320px'
                    }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#667eea',
                                animation: 'bounce 1.4s infinite ease-in-out both'
                            }} />
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#667eea',
                                animation: 'bounce 1.4s infinite ease-in-out 0.16s both'
                            }} />
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#667eea',
                                animation: 'bounce 1.4s infinite ease-in-out 0.32s both'
                            }} />
                        </div>
                        <span style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px' }}>
                            AI 思考中...
                        </span>
                    </div>
                )}
                
                <div ref={messagesEndRef} />
            </div>

            {/* 底部输入框 */}
            <div style={{
                padding: '20px 30px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    position: 'relative'
                }}>
                    <input
                        type="text"
                        placeholder="问我任何关于区块链的问题..."
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                const input = e.target;
                                if (input.value.trim()) {
                                    handleSend(input.value);
                                    input.value = '';
                                }
                            }
                        }}
                        style={{
                            width: '100%',
                            padding: '16px 60px 16px 24px',
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '16px',
                            color: '#fff',
                            fontSize: '15px',
                            outline: 'none',
                            transition: 'all 0.2s',
                            boxSizing: 'border-box'
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#667eea';
                            e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        }}
                    />
                    <button
                        onClick={(e) => {
                            const input = e.target.parentElement.querySelector('input');
                            if (input.value.trim()) {
                                handleSend(input.value);
                                input.value = '';
                            }
                        }}
                        style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            color: '#fff',
                            fontSize: '18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-50%) scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(-50%) scale(1)';
                        }}
                    >
                        ➤
                    </button>
                </div>
                <p style={{
                    textAlign: 'center',
                    color: 'rgba(255, 255, 255, 0.3)',
                    fontSize: '11px',
                    marginTop: '12px'
                }}>
                    由 deepseek-coder 6.7B 提供支持 · 本地运行，保护隐私
                </p>
            </div>

            {/* 动画样式 */}
            <style>{`
                @keyframes bounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1); }
                }
                
                ::-webkit-scrollbar {
                    width: 6px;
                }
                ::-webkit-scrollbar-track {
                    background: transparent;
                }
                ::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 3px;
                }
                ::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.3);
                }
            `}</style>
        </div>
    );
}
