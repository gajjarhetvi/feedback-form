const BASE = 'http://localhost:4000/api/messages';

export async function createMessage(data) {
    const res = await fetch(BASE, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
    });

    if(!res.ok) throw new Error('Could Not Send Message.');
    return res.json();
}

export async function getMessages() {
    const res = await fetch(BASE);

    if(!res.ok) throw new Error('Could Not Load Messages.');
    return res.json();
}

export async function removeMessage(id) {
    const res = await fetch(`${BASE}/${id}`, { method: 'DELETE'});
    
    if(!res.ok) throw new Error('Could Not Delete.');
    return res.json();
}