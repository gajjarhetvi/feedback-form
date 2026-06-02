const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateMessage({ name, email, subject, body }) {
    const errors = {};
    const n = (name || '').trim();
    const e = (email || '').trim();
    const b = (body || '').trim();

    if(n.length === 0) errors.name = 'Name is required.';
    else if(n.length > 100) errors.name = 'Max 100 chars.';
    
    if(e.length === 0) errors.email = 'Email is required.';
    else if(!EMAIL_RE.test(e)) errors.email = 'Enter a valid email.';
    
    if((subject || '').length > 150) errors.subject = 'Subject too long.';
    
    if(b.length < 10) errors.body = 'Message too short (min 10).';
    else if(b.length > 2000) errors.body = 'Max 2000 chars.';

    return errors;
}