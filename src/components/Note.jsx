import DeleteIcon from '@mui/icons-material/Delete'
function Note({ title, content, onDelete, id }) {
  function handleDelete() {
    onDelete(id)
  }
  return (
    <div className="note">
      <p>{title}</p>
      <p>{content}</p>
      <button onClick={handleDelete}>
        <DeleteIcon />
      </button>
    </div>
  )
}
export default Note
