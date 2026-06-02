import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMessages, deleteMessage } from '../features/messages/messagesSlice';
import { selectMessages, selectStatus, selectError } from '../features/messages/selectors';

export default function AdminTable() {
    const dispatch = useDispatch();
    const messages = useSelector(selectMessages);
    const status = useSelector(selectStatus);
    const error = useSelector(selectError);

    useEffect(() => { dispatch(fetchMessages()); }, [dispatch]);

    if (status === 'loading') return <p className="text-sky-500">Loading...</p>;
  if (status === 'failed')  return <p className="text-red-500">{error}</p>;
  if (messages.length === 0) return <p className="text-sky-400">No messages</p>;

  return (
    <div className="space-y-3">
      {messages.map((m) => (
        <div key={m.id} className="bg-white border border-sky-200 rounded-xl p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-bold text-sky-700">{m.name} <span className="text-sky-400 text-sm">({m.email})</span></p>
              {m.subject && <p className="text-sm font-medium">{m.subject}</p>}
            </div>
            <button onClick={() => dispatch(deleteMessage(m.id))} className="text-red-500 text-sm">
              Delete
            </button>
          </div>
          <p className="text-sm mt-2 whitespace-pre-wrap">{m.body}</p>
        </div>
      ))}
    </div>
  );
}