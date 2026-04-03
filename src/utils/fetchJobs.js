/**
 * Fetch jobs from JSearch API (RapidAPI)
 * @param {Object} params - Search parameters
 * @param {string} params.query - The search query (e.g. "software developer in Bangalore")
 * @param {number} params.page - Page number for pagination
 * @param {string} [params.employment_types] - Employment types (e.g. "FULLTIME,PARTTIME")
 * @param {boolean} [params.remote_jobs_only] - Whether to only show remote jobs
 */
export const fetchJobs = async ({ query, page = 1, employment_types, remote_jobs_only }) => {
  const apiKey = import.meta.env.VITE_JSEARCH_API_KEY;
  const apiHost = 'jsearch.p.rapidapi.com';
  const url = 'https://jsearch.p.rapidapi.com/search';

  // Debugging API Key Presence
  console.log('JSearch Debug: API Key provided:', apiKey ? 'Yes (Starts with ' + apiKey.substring(0, 4) + ')' : 'No');

  if (!apiKey) {
    throw new Error('VITE_JSEARCH_API_KEY is not defined in your environment variables.');
  }

  const queryParams = new URLSearchParams({
    query: query || 'developer jobs in India',
    page: page.toString(),
    num_pages: '1',
    country: 'in',
  });

  if (employment_types) {
    queryParams.append('employment_types', employment_types);
  }
  if (remote_jobs_only) {
    queryParams.append('remote_jobs_only', remote_jobs_only.toString());
  }

  const finalUrl = `${url}?${queryParams.toString()}`;
  console.log('JSearch Debug: Fetching URL:', finalUrl);

  try {
    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': apiHost,
      },
    });

    console.log('JSearch Debug: Response Status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('JSearch Debug: API Error Data:', errorData);
      throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('JSearch Debug: Full data received:', data);
    
    if (data.status !== 'OK') {
      throw new Error(data.message || 'API returned an unsuccessful status.');
    }

    return data.data; 
  } catch (error) {
    console.error('JSearch Debug: Fetch Exception:', error);
    throw error;
  }
};
