import { useMemo, useState } from 'react'
import { useNotes } from '../context/NotesContext.jsx'
import SearchBar from '../components/SearchBar.jsx'
import NotesList from '../components/NotesList.jsx'

export default function Trash() {
  const { notes, emptyTrash } = useNotes()
  const [search, setSearch] = useState('')

  const trashed = useMemo(() => {
    const q = search.trim().toLowerCase()
    return notes
      .filter(n => n.isDeleted)
      .filter(
        n =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q)
      )
      .sort((a, b) => b.updatedAt - a.updatedAt)
  }, [notes, search])

  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-[240px]">
          <h1 className="text-2xl font-bold mb-1">Trash</h1>
          <p className="text-sm text-slate-500 mb-4">
            {trashed.length} note{trashed.length !== 1 ? 's' : ''} in trash
          </p>
          <SearchBar value={search} onChange={setSearch} placeholder="Search trash..." />
        </div>
        {trashed.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Permanently delete all notes in trash?')) emptyTrash()
            }}
            className="px-4 py-2 text-sm rounded-lg border border-red-300 text-red-600 hover:bg-red-50"
          >
            Empty trash
          </button>
        )}
      </div>
      <NotesList
        notes={trashed}
        variant="trash"
        emptyMessage={search ? 'No notes in trash match your search' : 'Trash is empty'}
      />
    </>
  )
}
