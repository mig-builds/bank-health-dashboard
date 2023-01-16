export function formatThousands(value) {
  if (value === null || value === undefined) {
    return '-';
  }

  return (value * 1000).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function formatPercent(value) {
  if (value === null || value === undefined) {
    return '-';
  }

  return `${value.toFixed(2)}%`;
}

export function computeCapitalRatio(asset, equity) {
  if (!asset) {
    return null;
  }

  return (equity / asset) * 100;
}

export function riskLevelFromCapitalRatio(ratio) {
  if (ratio === null) {
    return 'unknown';
  }

  if (ratio < 6) {
    return 'high';
  }

  if (ratio < 9) {
    return 'medium';
  }

  return 'low';
}

// review
