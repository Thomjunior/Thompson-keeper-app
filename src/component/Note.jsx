function Note({ title, content, onDelete, id }) {
  function handleSubmit() {
    onDelete(id)
    
  }
  return (
    <div className="note">
      <p>{title}</p>
      <p>{content}</p>
      <button onClick={handleSubmit}>Delete</button>
    </div>
  )
}
export default Note
