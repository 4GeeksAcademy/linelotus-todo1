import React, { useState } from 'react';

const Task = ({ task, setTasks}) => {
    const [inputVal, setInputVal] = useState(""); 
    // State to manage the input value
    const [listItems, setListItems] = useState([]);
    // State to manage the list of tasks


 const handleInputChange = (indexToDelete) => {
    setListItems(listItems.filter((_, index) => index !== indexToDelete));
// Function to handle input change and delete task
    };
    return (
        <div className="todo-container justify-content-center mb-5">
            <h2>Tasks</h2>
        <ul> 
            <input type="text" className="form-control mb-5"
              onChange={(e) => setInputVal(e.target.value)} value={inputVal}
            

             onKeyDown= {(e) => {console.log("LIST ITEMS", listItems);
                if (e.key === 'Enter') {(setListItems([...listItems, inputVal])); 
                    setInputVal("");
                    } 
                    placeholder="Add a new task"
                    
                    } } />

                {listItems.map((item, index) => (
                    <li key={index}>
                        {item + " "}
                        <button onClick={() => handleInputChange(index)}> Delete</button>
                    </li>
                ))}

            <div className ="itemNum">
                <p><strong>Number of Items: {listItems.length}</strong></p>
            </div>

           
            </ul>
        </div>
    )
 }
export default Task;