import { useState } from 'react';

  const Counter = () => {
  const [count, setCount] = useState(0)

    const increment = () => {
    setCount(count + 1)
  };
  return (
    <>
    <p>You clicked {count} times</p>
    <button onClick={increment}>Click here!</button>
    </>
  )
};

export default Counter