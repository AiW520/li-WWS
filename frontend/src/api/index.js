const API_BASE = 'http://localhost:8000';

export async function sendMessage(question, session_id = 'default') {
    const res = await fetch(`${API_BASE}/chat/`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ question, session_id})
    });
    return res.json();
}

export async function getHistory(session_id = 'default') {
    const res = await
fetch(`${API_BASE}/chat/getHistory/${session_id}`);
    return res.json();
}