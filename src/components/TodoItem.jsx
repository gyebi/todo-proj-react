export default function TodoItem({todo, toggleTodo, deleteTodo}){

    return(
        <div className = "todo-item "> 
            <input
                type = "checkbox"
                checked = {todo.completed}
                onChange= {() => toggleTodo(todo.id)}
            />

            <span
                style = {{
                    textDecoration:todo.completed ? "line-through" : "none",
                }}
                > {todo.text}</span>

            <button className= "delete-btn" onClick = {() => deleteTodo(todo.id)}>x</button>

        </div>
    );

}