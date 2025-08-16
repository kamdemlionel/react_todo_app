import React,{useState} from 'react'


function EditTodoForm({editTodo, task}) {
  const [value, setValue] = useState(task.task)

  const handleSubmit = (e) => {
    e.preventDefault()

    editTodo(value, task.id)
    setValue('')
  }

  return (
    <div>
      <form className='TodoForm' onSubmit={handleSubmit}>
        <input className='todo-input' type='text' placeholder='update todo' value={value} onChange={(e) => setValue(e.target.value)} />
        <button type='submit' className='todo-btn'>edit Todo</button>
      </form>
    </div>
  )
}

export default EditTodoForm
