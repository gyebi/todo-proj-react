export default function Footer({clearCompleted}){

    return(

        <div >
            <button className = "clear-btn" onClick = {clearCompleted}>Clear Completed</button>
        </div>
    );
}