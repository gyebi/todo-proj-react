import { useState } from 'react'
import './style.css';

import Header from "./components/Header";
import TodoInput from  "./components/TodoInput";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";

function App() {
 
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");


  function addTodo(){

    if (input.trim()==="") return;

    const newTodo = {

      id : Date.now(),
      text:input,
      completed:false,

    };

    setTodos([...todos, newTodo]);
    setInput("");

  }

  function toggleTodo(id){

    setTodos(
      todos.map((todo) =>
      todo.id===id 
      ?{...todo,completed: !todo.completed}
    :todo)
    );

  }

  function deleteTodo(id){

    setTodos(todos.filter((todo)=> todo.id !== id));

  }

  
    function clearCompleted(){

    setTodos(todos.filter((todo)=> !todo.completed));

  }


  const filteredTodos = todos.filter((todo) =>{

    if(filter === "active") return !todo.completed;
    if(filter === "completed") return todo.completed;

    return true;

  });

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    
      <div className="app-container">
        
      <Header />

      <TodoInput
        input={input}
        setInput={setInput}
        addTodo={addTodo}
      />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
        remaining={remaining}
      />

      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />

      <Footer clearCompleted={clearCompleted} />
        </div>
  );
}

export default App
