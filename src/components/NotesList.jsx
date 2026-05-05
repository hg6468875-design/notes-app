import NoteCard from './NoteCard.jsx'

export default function NotesList({ notes, onEdit, variant, emptyMessage }) {
  if (notes.length === 0) {
    if (!emptyMessage) return null
    return (
      <div className="text-center py-16 text-slate-400">
        <p>{emptyMessage}</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map(note => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} variant={variant} />
      ))}
    </div>
  )
}
