import axios from 'axios';

const BASE_URL = 'https://api.fdic.gov/banks';
const INSTITUTION_FIELDS = 'NAME,CERT,ASSET,DEP,EQ,ROA,ROE,STNAME,ACTIVE,CITY';
const FINANCIAL_FIELDS = 'REPDTE,ASSET,DEP,EQ,ROA,ROE';

export async function searchInstitutions(query, limit = 20) {
  const response = await axios.get(`${BASE_URL}/institutions`, {
    params: {
      filters: `NAME:"${query}"`,
      fields: INSTITUTION_FIELDS,
      limit
    }
  });

  return response.data.data.map((entry) => entry.data);
}

export async function fetchTopInstitutionsByState(state, limit = 20) {
  const response = await axios.get(`${BASE_URL}/institutions`, {
    params: {
      filters: `STNAME:"${state}"`,
      fields: INSTITUTION_FIELDS,
      sort_by: 'ASSET',
      sort_order: 'DESC',
      limit
    }
  });

  return response.data.data.map((entry) => entry.data);
}

export async function fetchInstitutionHistory(cert, limit = 20) {
  const response = await axios.get(`${BASE_URL}/financials`, {
    params: {
      filters: `CERT:${cert}`,
      fields: FINANCIAL_FIELDS,
      sort_by: 'REPDTE',
      sort_order: 'DESC',
      limit
    }
  });

  return response.data.data.map((entry) => entry.data).reverse();
}

// minor cleanup
