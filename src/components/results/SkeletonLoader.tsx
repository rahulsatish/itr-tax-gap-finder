export function SkeletonLoader() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Summary cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-32" />
        ))}
      </div>

      {/* Main content skeleton */}
      <div className="space-y-4">
        <div className="bg-gray-200 rounded-lg h-12" />
        <div className="bg-gray-200 rounded-lg h-64" />
      </div>

      {/* Suggestions skeleton */}
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-24" />
        ))}
      </div>
    </div>
  );
}
