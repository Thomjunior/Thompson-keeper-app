import Header from './Header'
import CreateArea from './CreateArea'
import Note from './Note'
import Footer from './Footer'
import { useState } from 'react'
function App() {
  const [notes, setNotes] = useState([])
  function handleSubmit(newNotes) {
    setNotes((prevNotes) => {
      return [...prevNotes, newNotes]
    })
  }
  function handleDelete(id) {
    setNotes((prevNotes) => {
      return prevNotes.filter((numItem, index) => {
        return index != id
      })
    })
  }
  return (
    <div>
      <Header />
      <CreateArea onsubmit={handleSubmit} />
      {notes.map((note, index) => (
        <Note
          title={note.title}
          key={index}
          id={index}
          content={note.content}
          onDelete={handleDelete}
        />
      ))}
      <Footer />
    </div>
  )
}
export default App
