export default function ChartCard({ title }: { title: string }) {
  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm">
      <h3 className="text-gray-500 text-sm mb-4">{title}</h3>
      <div className="h-48 bg-gray-50 flex items-center justify-center text-gray-400">
        Chart Placeholder
      </div>
    </div>
  );
}
