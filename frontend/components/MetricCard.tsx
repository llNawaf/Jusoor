export default function MetricCard({ name, status }: { name: string, status: string }) {
  return (
    <div className="flex justify-between p-3 bg-gray-50 rounded mb-2">
      <span>{name}</span>
      <span className="font-medium">{status}</span>
    </div>
  );
}
