export default function StatusNote({ state, error }) {
  if (state === 'loading') return <p className="text-sky-500 text-sm">Sending... </p>;
  if (state === 'succeeded') return <p className="text-green-600 text-sm">Sent!</p>;
  if (state === 'failed') return <p className="text-red-500 text-sm">{error}</p>;
  return null;
}