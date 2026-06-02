import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitMessage, resetSubmit } from '../features/messages/messagesSlice';
import { selectSubmitState, selectError } from '../features/messages/selectors';
import { validateMessage } from '../utils/validate';
import StatusNote from './StatusNote';

const EMPTY = { name: '', email: '', subject: '', body: '' };

export default function ContactForm() {
    const dispatch = useDispatch();
    const submitState = useSelector(selectSubmitState);
    const error = useSelector(selectError);
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});

    const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    useEffect(() => {
    if (submitState === 'succeeded') {
      setForm(EMPTY);
      console.log('submitState:', submitState);
      const t = setTimeout(() => dispatch(resetSubmit()), 2000);
      return () => clearTimeout(t);
    }
  }, [submitState, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateMessage(form);
    if (Object.keys(found).length > 0) { setErrors(found); return; }
    setErrors({});
    dispatch(submitMessage(form));
  };


  return (
    <form onSubmit={handleSubmit} className="bg-white border border-sky-200 rounded-xl p-6 space-y-3">
      <h1 className="text-xl font-bold text-sky-700">Contact Us</h1>

      <div>
        <input value={form.name} onChange={update('name')} placeholder="Your name "
               className="w-full border border-sky-300 rounded-lg p-2" />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>
      <div>
        <input value={form.email} onChange={update('email')} placeholder="Email"
               className="w-full border border-sky-300 rounded-lg p-2" />
        {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
      </div>
      <div>
        <input value={form.subject} onChange={update('subject')} placeholder="Subject (optional)"
               className="w-full border border-sky-300 rounded-lg p-2" />
        {errors.subject && <p className="text-red-500 text-xs">{errors.subject}</p>}
      </div>
      <div>
        <textarea value={form.body} onChange={update('body')} rows={4}
                  placeholder="Your message "
                  className="w-full border border-sky-300 rounded-lg p-2" />
        {errors.body && <p className="text-red-500 text-xs">{errors.body}</p>}
      </div>

      <button disabled={submitState === 'loading'}
              className="bg-sky-600 text-white px-4 py-2 rounded-lg disabled:opacity-50">
        Send 
      </button>
      <StatusNote state={submitState} error={error} />
    </form>
  );
}