import { useMemo, useState } from 'react'
import { useNotes } from '../context/NotesContext.jsx'
import SearchBar from '../components/SearchBar.jsx'
import NotesList from '../components/NotesList.jsx'
import NoteForm from '../components/NoteForm.jsx'

export default function Archive() {
  const { notes } = useNotes()
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)

  const archived = useMemo(() => {
    const q = search.trim().toLowerCase()
    return notes
      .filter(n => n.isArchived && !n.isDeleted)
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
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Archive</h1>
        <p className="text-sm text-slate-500 mb-4">
          {archived.length} archived note{archived.length !== 1 ? 's' : ''}
        </p>
        <SearchBar value={search} onChange={setSearch} placeholder="Search archive..." />
      </div>
      <NotesList
        notes={archived}
        onEdit={setEditing}
        variant="archive"
        emptyMessage={search ? 'No archived notes match your search' : 'No archived notes'}
      />
      <NoteForm open={!!editing} onClose={() => setEditing(null)} note={editing} />
    </>
  )
}
