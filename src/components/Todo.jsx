import React, { useEffect, useState, useRef} from 'react';
import './CSS/Todo.css';
import TodoItems from './Todoitems'; 

let count = 0;

const Todo = () => {

  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  const add = () => {

    if (!inputRef.current.value.trim()) return; 

    setTodos([
      ...todos,
      {
        no: count++,
        text: inputRef.current.value,
        display: ""
      }
    ]);

    inputRef.current.value = "";
    localStorage.setItem("todos-count", count);
  };

  useEffect(() => {
    setTodos(JSON.parse(localStorage.getItem("todos")));
    count = localStorage.getItem("todos-count") ;
  },[]);

  useEffect(() => {
    setTimeout(() => {
      console.log(todos);
      localStorage.setItem("todos", JSON.stringify(todos));
    }, 100);
  }, [todos]);

  return (
    <div className='todo'>

      <div className="todo-header">To-Do List</div>

      <div className="todo-add">
        <input
          ref={inputRef}
          type="text"
          placeholder='Add a new task'
          className='todo-input'

          
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              add();
            }
          }}
        />


        <div onClick={add} className="todo-add-btn">
          ADD
        </div>
      </div>

      <div className="todo-list">

        {todos.map((items, index) => {
          return (
            <TodoItems
              key={index}
              no={items.no}
              setTodos={setTodos}
              display={items.display}
              text={items.text}
            />
          );
        })}

      </div>

    </div>
  );
};

export default Todo;
