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
    console.warn('VITE_JSEARCH_API_KEY is missing. Returning mock data instead.');
    
    // Determine the "center" of the search based on city name in query
    const cityCoords = {
      'Bangalore': { lat: 12.9716, lng: 77.5946 },
      'Chennai':   { lat: 13.0827, lng: 80.2707 },
      'Mumbai':    { lat: 19.0760, lng: 72.8777 },
      'Hyderabad': { lat: 17.3850, lng: 78.4867 },
      'Pune':      { lat: 18.5204, lng: 73.8567 },
      'Delhi':     { lat: 28.6139, lng: 77.2090 },
      'Coimbatore':{ lat: 11.0168, lng: 76.9558 },
      'Kochi':     { lat: 9.9312,  lng: 76.2673 },
      'Kolkata':   { lat: 22.5726, lng: 88.3639 },
      'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
      'India':     { lat: 20.5937, lng: 78.9629 }
    };

    let center = cityCoords['India'];
    for (const city in cityCoords) {
      if (query.includes(city)) {
        center = cityCoords[city];
        break;
      }
    }

    // Return dynamic mock data around that center
    return [
      {
        job_id: `mock-1-${query}`,
        employer_name: 'Stellar Systems',
        employer_logo: 'https://ui-avatars.com/api/?name=Stellar+Systems&background=020617&color=fff',
        job_title: 'Senior Product Designer',
        job_city: query.split('in ')[1] || 'India',
        job_country: 'IN',
        job_latitude: center.lat + (Math.random() - 0.5) * 0.1,
        job_longitude: center.lng + (Math.random() - 0.5) * 0.1,
        job_employment_type: 'Fulltime',
        job_description: 'We are looking for a Senior Product Designer to join our Core Experience team...',
        job_apply_link: 'https://google.com/search?q=stellar+systems+jobs',
        job_posted_at_datetime_utc: new Date().toISOString()
      },
      {
        job_id: `mock-2-${query}`,
        employer_name: 'Growth Metrics',
        employer_logo: 'https://ui-avatars.com/api/?name=Growth+Metrics&background=0f172a&color=fff',
        job_title: 'UX Research Lead',
        job_city: query.split('in ')[1] || 'India',
        job_country: 'IN',
        job_latitude: center.lat + (Math.random() - 0.5) * 0.1,
        job_longitude: center.lng + (Math.random() - 0.5) * 0.1,
        job_employment_type: 'Fulltime',
        job_description: 'Lead qualitative and quantitative research initiatives...',
        job_apply_link: 'https://google.com/search?q=growth+metrics+jobs',
        job_posted_at_datetime_utc: new Date().toISOString()
      },
      {
        job_id: `mock-3-${query}`,
        employer_name: 'Atomic UI',
        employer_logo: 'https://ui-avatars.com/api/?name=Atomic+UI&background=1e293b&color=fff',
        job_title: 'Design Systems Engineer',
        job_city: query.split('in ')[1] || 'India',
        job_country: 'IN',
        job_latitude: center.lat + (Math.random() - 0.5) * 0.1,
        job_longitude: center.lng + (Math.random() - 0.5) * 0.1,
        job_employment_type: 'Fulltime',
        job_description: 'Bridge the gap between design and front-end engineering...',
        job_apply_link: 'https://google.com/search?q=atomic+ui+jobs',
        job_posted_at_datetime_utc: new Date().toISOString()
      }
    ];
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

