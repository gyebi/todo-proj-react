export default function TodoInput({input, setInput, addTodo}){

    return(
        <div className = "todo-input">
            <input type = "text" placeholder = "Add a task..."
                    value= {input} onChange={(e) => setInput(e.target.value)}
                    />   

            <button onClick = {addTodo}>Add</button>
        </div>           
    );
}