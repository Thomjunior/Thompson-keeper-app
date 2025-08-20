import { useState } from 'react'
import AddCircleIcon from '@mui/icons-material/AddCircle'
function CreateArea({ onAdd }) {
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
  function submit(event) {
    onAdd(note)
    event.preventDefault()
    setNote({
      title: '',
      content: '',
    })
  }
  return (
    <div>
      <form className="create-note">
        <input
          name="title"
          value={note.title}
          placeholder="enter the title"
          onChange={handleChange}
        />
        <textarea
          name="content"
          value={note.content}
          placeholder="enter the content"
          rows={3}
          onChange={handleChange}
        />
        <button onClick={submit}>
          <AddCircleIcon />
        </button>
      </form>
    </div>
  )
}
export default CreateArea
