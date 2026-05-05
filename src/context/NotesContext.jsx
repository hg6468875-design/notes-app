import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuid } from 'uuid'

const NotesContext = createContext(null)
const STORAGE_KEY = 'notes-app:notes'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => load())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const createNote = ({ title, description, tags }) => {
    const now = Date.now()
    const note = {
      id: uuid(),
      title: (title || '').trim(),
      description: (description || '').trim(),
      tags: (tags || []).map(t => t.trim()).filter(Boolean),
      isPinned: false,
      isArchived: false,
      isDeleted: false,
      createdAt: now,
      updatedAt: now,
    }
    setNotes(prev => [note, ...prev])
  }

  const updateNote = (id, patch) => {
    setNotes(prev => prev.map(n =>
      n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n
    ))
  }

  const togglePin = id => {
    setNotes(prev => prev.map(n =>
      n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: Date.now() } : n
    ))
  }

  const archiveNote = id => updateNote(id, { isArchived: true, isPinned: false })
  const unarchiveNote = id => updateNote(id, { isArchived: false })
  const trashNote = id => updateNote(id, { isDeleted: true, isPinned: false })
  const restoreNote = id => updateNote(id, { isDeleted: false })
  const deletePermanent = id => setNotes(prev => prev.filter(n => n.id !== id))
  const emptyTrash = () => setNotes(prev => prev.filter(n => !n.isDeleted))

  const value = {
    notes,
    createNote,
    updateNote,
    togglePin,
    archiveNote,
    unarchiveNote,
    trashNote,
    restoreNote,
    deletePermanent,
    emptyTrash,
  }

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}

export function useNotes() {
  const ctx = useContext(NotesContext)
  if (!ctx) throw new Error('useNotes must be used within NotesProvider')
  return ctx
}
