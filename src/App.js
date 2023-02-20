import React, { useState } from 'react';
import './App.css';
import SearchPanel from './components/SearchPanel';
import InstitutionList from './components/InstitutionList';
import InstitutionDetail from './components/InstitutionDetail';
import HistoryChart from './components/HistoryChart';
import { searchInstitutions, fetchInstitutionHistory } from './api/fdicApi';

function App() {
  const [institutions, setInstitutions] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function runSearch(query) {
    setLoading(true);
    setError('');

    searchInstitutions(query)
      .then((results) => {
        setInstitutions(results);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to search FDIC institution data');
        setLoading(false);
      });
  }

  function handleSelect(bank) {
    setSelectedBank(bank);
    setHistory([]);

    fetchInstitutionHistory(bank.CERT).then(setHistory).catch(() => {
      setError('Unable to load historical financials for this bank');
    });
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Bank Health Dashboard</h1>
        <p>Exploring FDIC public financial data in the wake of the March 2023 banking crisis</p>
      </header>

      <SearchPanel onSearch={runSearch} />

      {error && <p className="error-message">{error}</p>}
      {loading && <p className="status-message">Searching...</p>}

      <div className="app-content">
        <InstitutionList institutions={institutions} onSelect={handleSelect} />

        <div className="detail-column">
          <InstitutionDetail bank={selectedBank} />
          <HistoryChart history={history} />
        </div>
      </div>
    </div>
  );
}

export default App;

// review
