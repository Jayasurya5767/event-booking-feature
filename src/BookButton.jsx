// src/BookButton.jsx
import React from 'react';

// Use React.memo to ensure the component only re-renders if its props change.
// This is crucial for verifying useCallback's effect.
const BookButton = React.memo(({ eventId, onClickHandler }) => {
  // Performance Verification: Log when the component renders
  console.log(`👉 BookButton **${eventId}** RENDERED`);

  const handleClick = () => {
    // Call the memoized handler passed down from the parent
    onClickHandler(eventId);
  };

  return (
    <button 
      onClick={handleClick}
      style={{ padding: '10px 15px', margin: '5px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
    >
      Book **{eventId}**
    </button>
  );
});

export default BookButton;