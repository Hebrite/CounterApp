import React, { useState, useEffect} from "react";

import './App.css';

const App = () => {
 const [count, setCount] = useState(0)

    const MIN_LIMIT = 0;

       const handleClick1 = () => {
            setCount(count + 1)
             }

      const handleClick2 = () => {
         if (count > MIN_LIMIT)
         setCount(count - 1)
            };

          useEffect(() => {
               if (count <= MIN_LIMIT) {
                 console.log(`Limit of ${MIN_LIMIT} exceeded! Current count is: ${count}`);
               }
             });
 

  return(
   <div className="open">
   Counter App
   <div className="countapp">
       {count}
   </div>
    
         
  <div className="buttons">
   <div className="increasebuttons">
             <button onClick={handleClick1}> 
                  Increase 
             </button>
   </div>

<div className="decreasebuttons">
      <button onClick = {handleClick2}> 
            Decrease
      </button></div>
      </div>
      </div>
   
   
);
   };
 
export default App;


