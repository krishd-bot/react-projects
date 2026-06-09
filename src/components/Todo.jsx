import { useState } from "react"
function Todo() {
 const [task , setTask] = useState(" ")
 const [todos, setTodos] = useState([])

 const addTodo = () => {
    if (task.trim() === " ") return;

    setTodos([...todos, task]);
    setTask("")
 }

 const deleteTodo = (index) => {
   const updateTodos = todos.filter((_, idx) => idx !== index)
   setTodos(updateTodos)
 }
    return(
        <div>
            <h1>Todo List</h1>
          <div className="input-list">
            <input type="text" placeholder="Enter your task.." value={task} onChange={(e) => setTask(e.target.value)}/>
            <button className="add-btn" onClick={addTodo}>Add</button>
          </div>
          <div className="show-task">
            {todos.map((todo, index) => {
                return <li key={index}>{todo}
                 <button className="delete" onClick={() => deleteTodo(index)}>Delete</button>
                </li>

            })}
            
           
          </div>


        </div>
    )
}

export default Todo