import { useMemo, useState } from 'react'
import { useNotes } from '../context/NotesContext.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TagFilter from '../components/TagFilter.jsx'
import NotesList from '../components/NotesList.jsx'
import NoteForm from '../components/NoteForm.jsx'

export default function Home() {
  const { notes } = useNotes()
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const active = useMemo(
    () => notes.filter(n => !n.isArchived && !n.isDeleted),
    [notes]
  )

  const allTags = useMemo(() => {
    const set = new Set()
    active.forEach(n => n.tags?.forEach(t => set.add(t)))
    return Array.from(set).sort()
  }, [active])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return active.filter(n => {
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q)
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every(t => n.tags?.includes(t))
      return matchesSearch && matchesTags
    })
  }, [active, search, selectedTags])

  const pinned = useMemo(
    () => filtered.filter(n => n.isPinned).sort((a, b) => b.updatedAt - a.updatedAt),
    [filtered]
  )
  const others = useMemo(
    () => filtered.filter(n => !n.isPinned).sort((a, b) => b.updatedAt - a.updatedAt),
    [filtered]
  )

  const toggleTag = t =>
    setSelectedTags(prev => (prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]))

  const openCreate = () => {
    setEditing(null)
    setFormOpen(true)
  }
  const openEdit = n => {
    setEditing(n)
    setFormOpen(true)
  }

  const showEmpty = pinned.length === 0 && others.length === 0
  const emptyMsg =
    search || selectedTags.length
      ? 'No notes match your filters'
      : 'No notes yet — click "New Note" to create one'

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} />
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 whitespace-nowrap shadow-sm"
        >
          + New Note
        </button>
      </div>

      {allTags.length > 0 && (
        <div className="mb-6">
          <TagFilter
            tags={allTags}
            selected={selectedTags}
            onToggle={toggleTag}
            onClear={() => setSelectedTags([])}
          />
        </div>
      )}

      {pinned.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Pinned
          </h2>
          <NotesList notes={pinned} onEdit={openEdit} variant="active" />
        </section>
      )}

      {others.length > 0 && (
        <section>
          {pinned.length > 0 && (
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Others
            </h2>
          )}
          <NotesList notes={others} onEdit={openEdit} variant="active" />
        </section>
      )}

      {showEmpty && (
        <div className="text-center py-16 text-slate-400">
          <p>{emptyMsg}</p>
        </div>
      )}

      <NoteForm open={formOpen} onClose={() => setFormOpen(false)} note={editing} />
    </>
  )
}
