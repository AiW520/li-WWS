import { useState} from 'react';

export default function ChatInput({ onSend }) {
    const [input,setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input);
        setInput('');
    };

    return (
        <div style={{ 
            display: 'flex', 
            gap: '10px', 
            padding: '16px',
            borderTop: '1px solid #E2E8F0'
        }}>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="问我任何区块链问题..."
                style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '16px'
                }}
            />
            <button
                onClick={handleSend}
                style={{
                    padding: '12px 24px',
                    background: '#3182CE',
                    color: '#FFF',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}
            >
                发送
            </button>
        </div>
    );
}