export default function FilterBar({setFilter, remaining}){

    return(
        <div className= "filter-bar">
            <button onClick = {() => setFilter("all")}>All</button>
            <button onClick = {() => setFilter("active")}>Active</button>
            <button onClick = {() => setFilter("completed")}>Completed</button>

            <span className = "tasks-left">{remaining} left</span>
        </div>
    )

}