import { useState } from "react";
import '../counter.css';

export default function Counter(){

    const [counter, setCounter] = useState(0);
    const [message, setMessage] = useState("");

    function handleIncrease(){

        setCounter(counter + 1);
        setMessage("Button clicked, increased by 1 ");

    }

    function handleDecrease(){

        setCounter(counter - 1);
        setMessage("Button Clicked, reduced by 1");

    }
    return(
        <div clasName = 'container'>
            <h3>testing a Counter Button</h3>
            <div className='counter-text'>
                {counter}
            </div>
            <p>{`counter value :${counter}`}</p>
            <p className = "msg">{message}</p>

            <button className="btn upBtn" onClick = {handleIncrease}>
                Click Me Up
                </button>
            <button className="btn downBtn" onClick = {handleDecrease}>
                Click Me Down 
            </button>

        </div>

    );

}