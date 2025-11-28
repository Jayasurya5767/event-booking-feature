// src/ParentComponent.jsx
import React, { useState, useCallback } from 'react';
import BookButton from './BookButton';

function ParentComponent() {
  // State that causes ParentComponent to re-render
  const [count, setCount] = useState(0);

  // State to track which event was booked
  const [lastBookedEvent, setLastBookedEvent] = useState(null);

  // 1. Use useCallback to memoize the event handler
  // The function reference will remain stable across re-renders
  // because the dependency array ([]) is empty.
  const handleBookEvent = useCallback((eventId) => {
    console.log(`✅ Event Booked: ${eventId}`);
    setLastBookedEvent(eventId);
  }, []); // <-- Empty dependency array ensures stability

  const handleIncrementCount = () => {
    setCount(c => c + 1);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Parent Component (Re-renders: {count} times)</h2>
      <p>Last Booked Event: <strong>{lastBookedEvent || 'None'}</strong></p>
      
      <button 
        onClick={handleIncrementCount}
        style={{ padding: '10px 15px', backgroundColor: '#f97316', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '15px' }}
      >
        Click to Re-render Parent (Test Performance)
      </button>

      <hr />
      
      <h3>Available Events</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {/* Pass the stable, memoized handler to child components */}
        <BookButton eventId="Event-A" onClickHandler={handleBookEvent} />
        <BookButton eventId="Event-B" onClickHandler={handleBookEvent} />
        <BookButton eventId="Event-C" onClickHandler={handleBookEvent} />
      </div>
    </div>
  );
}

export default ParentComponent;