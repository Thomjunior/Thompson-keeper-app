import Header from './Header'
import CreateArea from './CreateArea'
import Note from './Note'
import Footer from './Footer'
import { useState } from 'react'
function App() {
  const [notes, setNotes] = useState([])
  function handleAdd(newNotes) {
    setNotes((prevNote) => {
      return [...prevNote, newNotes]
    })
  }
  function handleDelete(id) {
    setNotes((prevNote) => {
      return prevNote.filter((numItem, index) => {
        return index != id
      })
    })
  }
  console.log(notes)
  return (
    <div>
      <Header />
      <CreateArea onsubmit={handleAdd} />
      {notes.map((note, index) => (
        <Note
          key={index}
          id={index}
          title={note.title}
          content={note.content}
          onDelete={handleDelete}
        />
      ))}

      <Footer />
    </div>
  )
}
export default App
