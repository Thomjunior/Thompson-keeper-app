import { useState } from 'react'
import Header from './Header'
import CreateArea from './CreateArea'
import Note from './Note'
import Foter from './Foter'
import Phone from './Phone'
import NoteP from './NoteP'
function App() {
  const [notes, setNotes] = useState([])
  const [numbers, setNumbers] = useState([])
  function handleAdd(newNote) {
    setNotes((prevNotes) => {
      return [...prevNotes, newNote]
    })
  }
  function handelete(id) {
    setNumbers((prevNumber) => {
      return prevNumber.filter((numItem, index) => {
        return index != id
      })
    })
  }
  function handleDelete(id) {
    setNotes((prevNotes) => {
      return prevNotes.filter((noteItem, index) => {
        return index != id
      })
    })
  }

  function handleAd(contact) {
    setNumbers((prevContact) => {
      return [...prevContact, contact]
    })
  }

  return (
    <>
      <Header />
      <Phone onAd={handleAd} />
      <CreateArea onAdd={handleAdd} />
      {notes.map((noteItem, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={noteItem.title}
            content={noteItem.content}
            onDelete={handleDelete}
          />
        )
      })}
      {numbers.map((conctactItem, index) => {
        return (
          <NoteP
            id={index}
            key={index}
            num={conctactItem.phone}
            email={conctactItem.email}
            onDelete={handelete}
          />
        )
      })}
      <Foter />
    </>
  )
}
export default App
