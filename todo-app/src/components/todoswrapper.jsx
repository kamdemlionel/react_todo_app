import React, {useState} from 'react'
import Todoform from './todoform'
import {v4 as uuidv4} from 'uuid'
uuidv4();
import Todos from './todos'
import EditTodoForm from './edittodoform';

const TodosWrapper = () => {
  const [todos, setTodos] = useState([])

  const addTodo = todo => {
    setTodos([...todos, {id:uuidv4(), task: todo, completed: false, editing: false}])
    console.log(todos)
  }
  const toggleComplete = id => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ))
  }
  const deleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id))
  }
  const editTodo = id => {
    setTodos(todos.map(todo =>  
      todo.id === id? {...todo, isEditing: !todo.isEditing} : todo
    ))
  }
  const editTask = (task, id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, task, isEditing: !todo.isEditing} : todo
    ))
  }

  return (
    <div className='todos-wrapper'>
        <Todoform addTodo={addTodo} />
        {todos.map((todo, index) => (
          todo.isEditing ? (
            <EditTodoForm key={index} task={todo} editTodo={editTask} />
          
          ) : (
            <Todos key={index} task={todo} toggleComplete={toggleComplete} deleteTodo={deleteTodo} editTodo={editTodo} />

          )
          
        ))}
    </div>
  )
}

export default TodosWrapper
