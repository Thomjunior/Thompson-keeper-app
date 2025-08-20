function Note({ title, content, id, onDelete }) {
  function handleClick() {
    onDelete(id)
  }
  return (
    <div className="note">
      <p>{title}</p>
      <p>{content}</p>
      <button onClick={handleClick}>Delete</button>
    </div>
  )
}
export default Note
