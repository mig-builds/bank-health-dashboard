import React from 'react';
import { formatThousands, formatPercent, computeCapitalRatio, riskLevelFromCapitalRatio } from '../utils/formatting';

function InstitutionList({ institutions, onSelect }) {
  if (institutions.length === 0) {
    return <p className="empty-message">No institutions found</p>;
  }

  return (
    <table className="institution-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Assets</th>
          <th>Deposits</th>
          <th>ROA</th>
          <th>Capital Ratio</th>
          <th>Risk</th>
        </tr>
      </thead>
      <tbody>
        {institutions.map((bank) => {
          const capitalRatio = computeCapitalRatio(bank.ASSET, bank.EQ);
          const risk = riskLevelFromCapitalRatio(capitalRatio);

          return (
            <tr key={bank.CERT} onClick={() => onSelect(bank)}>
              <td>{bank.NAME}{bank.ACTIVE === 0 && <span className="inactive-tag">Closed</span>}</td>
              <td>{formatThousands(bank.ASSET)}</td>
              <td>{formatThousands(bank.DEP)}</td>
              <td>{formatPercent(bank.ROA)}</td>
              <td>{capitalRatio !== null ? formatPercent(capitalRatio) : '-'}</td>
              <td><span className={`risk-badge ${risk}`}>{risk}</span></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default InstitutionList;

// tidy up
