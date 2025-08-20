import { useState } from 'react'
function CreateArea({ onsubmit }) {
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
    event.preventDefault()
    onsubmit(note)
    setNote({
      title: '',
      content: '',
    })
  }

  return (
    <div>
      <form>
        <input
          name="title"
          placeholder="enter the title"
          onChange={handleChange}
          value={note.title}
        />
        <textarea
          name="content"
          placeholder="enter the content"
          onChange={handleChange}
          value={note.content}
          rows={3}
        />
        <button onClick={submit}>Add</button>
      </form>
    </div>
  )
}
export default CreateArea
