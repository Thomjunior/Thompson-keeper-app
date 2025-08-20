import { useState } from 'react'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import Fab from '@mui/material/Fab'
import Zoom from '@mui/material/Zoom'
function CreateArea({ onsubmit }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [note, setNote] = useState({
    title: '',
    content: '',
  })
  function handleChange(event) {
    const { name, value } = event.target
    setNote((prevNote) => {
      return { ...prevNote, [name]: value }
    })
  }
  console.log(note)
  function handleSubmit(event) {
    onsubmit(note)
    setNote({
      title: '',
      content: '',
    })
    event.preventDefault()
  }
  function expand() {
    setIsExpanded(true)
  }
  return (
    <form>
      {isExpanded && (
        <input
          name="title"
          placeholder="Title"
          value={note.title}
          onChange={handleChange}
        />
      )}
      <textarea
        name="content"
        onClick={expand}
        placeholder="enter the content"
        value={note.content}
        onChange={handleChange}
        rows={isExpanded ? 3 : 1}
      />
      <Zoom in={isExpanded}>
        <Fab onClick={handleSubmit}>
          <AddCircleIcon />
        </Fab>
      </Zoom>
    </form>
  )
}
export default CreateArea
