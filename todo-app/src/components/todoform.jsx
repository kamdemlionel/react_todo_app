import React,{useState} from 'react'


function Todoform({addTodo}) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    addTodo(value)
    setValue('')
  }

  return (
    <div>
      <form className='TodoForm' onSubmit={handleSubmit}>
        <input className='todo-input' type='text' placeholder='Add a new Todo' value={value} onChange={(e) => setValue(e.target.value)} />
        <button type='submit' className='todo-btn'>Add Todo</button>
      </form>
    </div>
  )
}

export default Todoform
