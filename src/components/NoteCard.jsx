import { useNotes } from '../context/NotesContext.jsx'

function PinIcon({ filled }) {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 17v5" />
      <path d="M9 10.76V6h6v4.76l3 3.74H6l3-3.74z" />
    </svg>
  )
}

export default function NoteCard({ note, onEdit, variant = 'active' }) {
  const {
    togglePin,
    archiveNote,
    unarchiveNote,
    trashNote,
    restoreNote,
    deletePermanent,
  } = useNotes()

  const clickable = !!onEdit

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3
          className={`font-semibold text-slate-900 truncate flex-1 ${clickable ? 'cursor-pointer hover:text-indigo-700' : ''}`}
          onClick={() => onEdit?.(note)}
        >
          {note.title || 'Untitled'}
        </h3>
        {variant === 'active' && (
          <button
            onClick={() => togglePin(note.id)}
            className={`p-1 rounded hover:bg-slate-100 transition-colors ${
              note.isPinned ? 'text-indigo-600' : 'text-slate-400'
            }`}
            title={note.isPinned ? 'Unpin' : 'Pin'}
          >
            <PinIcon filled={note.isPinned} />
          </button>
        )}
      </div>

      {note.description && (
        <p
          className={`text-sm text-slate-600 whitespace-pre-wrap line-clamp-5 mb-3 ${clickable ? 'cursor-pointer' : ''}`}
          onClick={() => onEdit?.(note)}
        >
          {note.description}
        </p>
      )}

      {note.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {note.tags.map(tag => (
            <span
              key={tag}
              className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-400">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-1">
          {variant === 'active' && (
            <>
              <button
                onClick={() => onEdit?.(note)}
                className="text-xs px-2 py-1 rounded hover:bg-slate-100 text-slate-600"
              >
                Edit
              </button>
              <button
                onClick={() => archiveNote(note.id)}
                className="text-xs px-2 py-1 rounded hover:bg-slate-100 text-slate-600"
              >
                Archive
              </button>
              <button
                onClick={() => trashNote(note.id)}
                className="text-xs px-2 py-1 rounded hover:bg-red-50 text-red-600"
              >
                Delete
              </button>
            </>
          )}
          {variant === 'archive' && (
            <>
              <button
                onClick={() => unarchiveNote(note.id)}
                className="text-xs px-2 py-1 rounded hover:bg-slate-100 text-slate-600"
              >
                Unarchive
              </button>
              <button
                onClick={() => trashNote(note.id)}
                className="text-xs px-2 py-1 rounded hover:bg-red-50 text-red-600"
              >
                Delete
              </button>
            </>
          )}
          {variant === 'trash' && (
            <>
              <button
                onClick={() => restoreNote(note.id)}
                className="text-xs px-2 py-1 rounded hover:bg-slate-100 text-slate-600"
              >
                Restore
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Delete this note permanently?')) deletePermanent(note.id)
                }}
                className="text-xs px-2 py-1 rounded hover:bg-red-50 text-red-600"
              >
                Delete forever
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
