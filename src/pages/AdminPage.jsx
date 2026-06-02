import AdminTable from '../components/AdminTable';
export default function AdminPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-sky-700 mb-4">Inbox</h1>
      <AdminTable />
    </div>
  );
}