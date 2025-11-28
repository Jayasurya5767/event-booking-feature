// src/App.jsx
import ParentComponent from './ParentComponent';
import './App.css';

function App() {
  return (
    <>
      <h1>Event Booking Feature Demo with useCallback</h1>
      <p>Open the browser console (F12) to see the **RENDERED** messages.</p>
      <ParentComponent />
    </>
  );
}

export default App;
