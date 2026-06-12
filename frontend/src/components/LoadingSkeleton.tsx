export default function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* SQL skeleton */}
      <div className="card">
        <div className="card-header">
          <div className="skeleton w-6 h-6 rounded-lg" />
          <div className="skeleton h-3 w-28 rounded" />
        </div>
        <div className="space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-4 w-5/6 rounded" />
        </div>
      </div>

      {/* Explanation skeleton */}
      <div className="card">
        <div className="card-header">
          <div className="skeleton w-6 h-6 rounded-lg" />
          <div className="skeleton h-3 w-32 rounded" />
        </div>
        <div className="space-y-2">
          <div className="skeleton h-3 w-full rounded" />
          <div className="skeleton h-3 w-5/6 rounded" />
          <div className="skeleton h-3 w-4/5 rounded" />
        </div>
      </div>

      {/* Table skeleton */}
      <div className="card">
        <div className="card-header">
          <div className="skeleton w-6 h-6 rounded-lg" />
          <div className="skeleton h-3 w-28 rounded" />
        </div>
        <div className="rounded-xl border border-gray-800 overflow-hidden">
          <div className="bg-gray-800/60 p-3 flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-3 w-20 rounded" />
            ))}
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-3 flex gap-4 border-t border-gray-800/60">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="skeleton h-3 w-16 rounded" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
