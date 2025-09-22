import React, { useState } from 'react';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [habitInput, setHabitInput] = useState('');

  // Add button click listener
  const handleAddClick = () => {
    if (habitInput.trim() !== '') {
      // this detects current date/time
      const currentDateTime = new Date().toLocaleString();
      
      const newHabit = { //makes a constant variable newHabit to hold habit object
        id: Date.now(),
        habit: habitInput.trim(),
        date: currentDateTime 
      };
      
      // Add habit to table
      setHabits([...habits, newHabit]);
      setHabitInput(''); // This clears the users input
    }
  };

  // Listener to make the enter key work when putting in a habit
  const handleKeyDown = (e) => { //'e' is event object
    if (e.key === 'Enter') {
      handleAddClick();
    }
  };

  // This listener just watched for whatever key user presses
  const handleInputChange = (e) => {
    setHabitInput(e.target.value);
  };

  return (
    <div className="app">
      <h1>Habit Tracker</h1>
      
      {/* Input Section */}
      <div className="input-section"> {/*connects to CSS*/}
        <label>Habit:</label>
        <input
          type="text"
          value={habitInput} //from react state
          onChange={handleInputChange} //call function
          onKeyDown={handleKeyDown} //calls enter
          placeholder="Enter a new habit"
        />
        <button onClick={handleAddClick}>Add</button>
      </div>

      {/* Habit List Table */}
      <div className="table-section">
        <h2>Habit List</h2>
        
        {habits.length === 0 ? ( //This checks if there are no habits. ? = if true : beneath is if false
          <p className="no-habits">Please add a habit!</p>
        ) : ( //javascript short hand for if/else statements
          <table className="habit-table">
            <thead>
              <tr>
                <th>Habit</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {habits.map((habit) => ( //this makes it so when i hit enter it makes a new row per habit
                <tr key={habit.id}> {/* adds unique key to rows */}
                  <td>{habit.habit}</td>
                  <td>{habit.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;