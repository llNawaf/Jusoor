export default function StatCard({ title, value }: { title: string, value: string }) {
  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  );
}
