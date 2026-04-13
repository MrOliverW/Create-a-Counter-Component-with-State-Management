import {useState } from 'react';

//The export function allows the Counter component to be impported in other files
export default function Counter() {


    const [count, setCount] = useState(0);


        // Increments the count by 1
        const increment = () => setCount(prevCount => prevCount +1);

        //Increments after a delay of 2 seconds
        const incrementDelay = () => setTimeout(() => setCount(prevCount => prevCount +1), 2000);
        
        //The 2000 represents a delay of 2000 milliseconds (2 seconds)

        //Increments Twice (functional updating)
        const incrementTwice = () => {
            increment();
            increment();
            //This is similar to the "increment" function but it calls the increments function twice as opposed to udpdating the state using setCount +1.
            //State updates in React are asynchronous so calling "incrementTwice" will not immediately update.
            //React batches state updates for performance reasons, so both calls to "increment" will be processed together, resulting in the count being incremented by 2.
        };

        //Increments Twice (queued batching)
        const incrementTwiceSmooth = () => {
            setCount(prevCount => prevCount +1);
            setCount(prevCount => prevCount +1);
            //This is similar to the "incrementTwice" function but instead of calling the "increment" function, it directly updates the state using setCount +1 twice.
            //React will batch these updates together, resulting in the count being incremented by 2 as well.
        };


        return (
            <div>
                <p>Counter: {count}</p>
                <button onClick={increment}>Increment</button>
                <button onClick={incrementDelay}>Increment with Delay</button>
                <button onClick={incrementTwice}>Increment Twice</button>
                <button onClick={incrementTwiceSmooth}>Increment Twice Smooth</button>
            </div>
        );
}