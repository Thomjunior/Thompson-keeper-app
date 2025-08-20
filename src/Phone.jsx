import { useState } from 'react'
function Phone({ onAd }) {
  const [number, setNumber] = useState({
    phoneNum: null,
    email: ' ',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setNumber((prevNumber) => {
      return { ...prevNumber, [name]: value }
    })
  }
  function submit(event) {
    onAd(number)
    event.preventDefault()
    setNumber({
      phoneNum: null,
      email: ' ',
    })
  }

  return (
    <div>
      <form>
        <input
          name="phone"
          type="number"
          placeholder="enter your number"
          value={number.phoneNum}
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          placeholder="enter your Email"
          value={number.email}
          onChange={handleChange}
        />
        <button onClick={submit}>Add</button>
      </form>
    </div>
  )
}
export default Phone
