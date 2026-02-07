import './CSS/Todoitems.css';

import tick from './assets/tick.png';
import cross from './assets/cross.png';
import not_tick from './assets/not_tick.png';

const TodoItems = ({ no, display, text, setTodos }) => {

  const deleteTodo = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter(todo => todo.no !== no);
    setTodos(data);
  };

  const toggle = (no) => {

    let data = JSON.parse(localStorage.getItem("todos")) || [];

    for (let i = 0; i < data.length; i++) {

      if (data[i].no === no) {

        data[i].display =
          data[i].display === "" ? "line-through" : "";

        break;
      }
    }

    localStorage.setItem("todos", JSON.stringify(data));

   
    setTodos([...data]);
  };


  return (
    <div className='todoitems'>

      <div
        className={`todoitems-container ${display}`}
        onClick={() => toggle(no)}  
      >

        {display === ""
          ? <img src={not_tick} alt='not tick' />
          : <img src={tick} alt='tick' />
        }

        <div className='todoitems-text'>
          {text}
        </div>

      </div>

      <img src={cross} alt='delete' onClick={() => deleteTodo(no)} />

    </div>
  );
};

export default TodoItems;
