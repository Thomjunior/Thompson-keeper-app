function NoteP({ num, email, id, onDelete }) {
  function handleDelete() {
    onDelete(id)
  }
  return (
    <div className="note">
      <p>{num}</p>
      <p>{email}</p>
      <button onClick={handleDelete}>delete</button>
    </div>
  )
}
export default NoteP
