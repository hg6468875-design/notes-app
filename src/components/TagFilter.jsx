export default function TagFilter({ tags, selected, onToggle, onClear }) {
  if (tags.length === 0) return null
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-1">
        Tags
      </span>
      {tags.map(tag => {
        const active = selected.includes(tag)
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              active
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-300 hover:border-indigo-400'
            }`}
          >
            #{tag}
          </button>
        )
      })}
      {selected.length > 0 && (
        <button
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-slate-700 underline ml-1"
        >
          Clear
        </button>
      )}
    </div>
  )
}
