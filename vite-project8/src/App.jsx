import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [initialTime, setInitialTime] = useState(30)
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(false)

 useEffect(() => {
    let timerId;
    if (isRunning && timeLeft > 0) {
      timerId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    // Cleanup: clear interval
    return () => clearInterval(timerId);
  }, [isRunning, timeLeft]);




  const handleInputChange = (e) => {
    const value = Number(e.target.value)
    setInitialTime(value)
    setTimeLeft(value)  
    setIsRunning(false) // Stop the timer when the input changes  
  }

  const handleStart = () => {
    // Start the countdown timer
     if (timeLeft > 0) {
      setIsRunning(true);
    }
  }

  const handlePause = () => {
    // Pause the countdown timer
    setIsRunning(false)
  }

  const handleReset = () => {
    // Reset the countdown timer
    setIsRunning(false);
    setTimeLeft(initialTime);
  } 

  return (
    <>
    <div>
      <h1>Countdown Timer</h1>
    </div>
    <div>
      <label>Set time (seconds):</label>
      <input type="number" 
             value={initialTime} 
             onChange={handleInputChange}/>
    </div>
    <div>
      <p>Time left: {timeLeft} seconds</p>
    </div>
    <div>
      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button>
    </div>
    </>
  )
}

export default App
