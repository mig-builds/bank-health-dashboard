import React from 'react';
import { formatThousands, formatPercent, computeCapitalRatio, riskLevelFromCapitalRatio } from '../utils/formatting';

function InstitutionDetail({ bank }) {
  if (!bank) {
    return <p className="empty-message">Select a bank to view details</p>;
  }

  const capitalRatio = computeCapitalRatio(bank.ASSET, bank.EQ);
  const risk = riskLevelFromCapitalRatio(capitalRatio);

  return (
    <div className="institution-detail">
      <h2>{bank.NAME}</h2>
      <p className="detail-location">{bank.CITY}, {bank.STNAME}</p>

      <div className="detail-grid">
        <div className="detail-box">
          <span>Total Assets</span>
          <strong>{formatThousands(bank.ASSET)}</strong>
        </div>
        <div className="detail-box">
          <span>Total Deposits</span>
          <strong>{formatThousands(bank.DEP)}</strong>
        </div>
        <div className="detail-box">
          <span>Total Equity</span>
          <strong>{formatThousands(bank.EQ)}</strong>
        </div>
        <div className="detail-box">
          <span>Return on Assets</span>
          <strong>{formatPercent(bank.ROA)}</strong>
        </div>
        <div className="detail-box">
          <span>Return on Equity</span>
          <strong>{formatPercent(bank.ROE)}</strong>
        </div>
        <div className={`detail-box risk-${risk}`}>
          <span>Capital Ratio</span>
          <strong>{capitalRatio !== null ? formatPercent(capitalRatio) : '-'}</strong>
        </div>
      </div>
    </div>
  );
}

export default InstitutionDetail;

// edge case
