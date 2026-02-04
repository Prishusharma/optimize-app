import  { Suspense, useCallback, useState } from 'react'
import LazyComponent from './components/LazyComponent';
import Counter from './components/Counter';

function App() {
const [count, setCount] = useState(0);
const [showLazy, setShowLazy] = useState(false);
const increment = useCallback(() => {
  setCount((prev) => prev + 1);
}, []);

  return (
    <div>
      <h1> React Perfornamce optimization</h1>
      <Counter count={count} onIncrement={increment} />
      <button onClick={() => setShowLazy((prev) => !prev)}>
        Toggle Lazy Component
        </button>
        {showLazy && (
          <Suspense fallback={<div>Loading...</div>}>
            <LazyComponent />
          </Suspense>
        )}
    </div>
  )
}

export default App
