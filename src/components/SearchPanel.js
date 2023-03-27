import React, { useState } from 'react';

const NOTABLE_BANKS = ['Silicon Valley Bank', 'First Republic Bank', 'Signature Bank', 'JPMorgan Chase Bank'];

function SearchPanel({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  }

  return (
    <div className="search-panel">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search bank name..."
        />
        <button type="submit">Search</button>
      </form>
      <div className="notable-banks">
        {NOTABLE_BANKS.map((name) => (
          <button key={name} className="notable-chip" onClick={() => onSearch(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchPanel;

// polish
