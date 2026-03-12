import TodoItem from "./TodoItem";

export default function TodoList({todos, toggleTodo, deleteTodo}){

    return(

        <div className = "todo-item">
            {todos.map((todo) =>(
            <TodoItem
                key = {todo.id}
                todo= {todo}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
            />

            ))}
        </div>
    );
}