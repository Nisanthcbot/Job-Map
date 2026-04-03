import Papa from 'papaparse';
import JSZip from 'jszip';

// Parse a raw CSV string based on its known type format from LinkedIn
const parseCSV = (csvString, type) => {
  return new Promise((resolve) => {
    Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: () => {
        resolve([]);
      }
    });
  });
};

const mapProfile = (rows) => {
  if (!rows || rows.length === 0) return {};
  const data = rows[0];
  return {
    name: [data['First Name'], data['Last Name']].filter(Boolean).join(' '),
    title: data['Headline'] || '',
    summary: data['Summary'] || '',
    location: data['Geo Location'] || '',
    // Try to extract a clean URL if "Websites" contains a link
    portfolio: data['Websites'] ? data['Websites'].split(',')[0] : '',
    linkedin: '' // Not reliably inside 'Profile.csv', usually inferred
  };
};

const mapPositions = (rows) => {
  if (!rows) return [];
  return rows.map((r, i) => ({
    id: Date.now() + i, // Generate unique ID
    role: r['Title'] || '',
    company: r['Company Name'] || '',
    period: `${r['Started On'] || 'Unknown'} — ${r['Finished On'] || 'PRESENT'}`,
    current: !r['Finished On'],
    bullets: r['Description'] ? r['Description'].split('\n').filter(Boolean) : []
  })).filter(pos => pos.role || pos.company);
};

const mapEducation = (rows) => {
  if (!rows) return [];
  return rows.map((r, i) => ({
    id: Date.now() + 1000 + i,
    school: r['School Name'] || '',
    degree: r['Degree Name'] || '',
    year: `Class of ${r['Finished On'] || 'Unknown'}`
  })).filter(edu => edu.school);
};

const mapSkills = (rows) => {
  if (!rows) return { technical: [], soft: [] };
  // LinkedIn skills are just an array of Strings under 'Name'
  const skills = rows.map(r => r['Name']).filter(Boolean);
  // Default assign all to technical for simplicity since LinkedIn doesn't categorize
  return { technical: skills, soft: [] };
};

/**
 * Extracts and maps LinkedIn Data from a ZIP file blob
 */
export const extractLinkedInZip = async (zipFile) => {
  const zip = new JSZip();
  const contents = await zip.loadAsync(zipFile);
  
  const parsedData = { profile: {}, positions: [], education: [], skills: { technical: [], soft: [] } };

  // Loop through zip contents to find known target CSVs
  for (const filename of Object.keys(contents.files)) {
    // Check if the filename ends with the target names (handling subfolder structures if present)
    if (filename.match(/Profile\.csv$/i)) {
      const csvStr = await contents.files[filename].async("string");
      parsedData.profile = mapProfile(await parseCSV(csvStr));
    } else if (filename.match(/Positions\.csv$/i)) {
      const csvStr = await contents.files[filename].async("string");
      parsedData.positions = mapPositions(await parseCSV(csvStr));
    } else if (filename.match(/Education\.csv$/i)) {
      const csvStr = await contents.files[filename].async("string");
      parsedData.education = mapEducation(await parseCSV(csvStr));
    } else if (filename.match(/Skills\.csv$/i)) {
      const csvStr = await contents.files[filename].async("string");
      parsedData.skills = mapSkills(await parseCSV(csvStr));
    }
  }

  return parsedData;
};

/**
 * Parses a single CSV file manually targeted as Profile (Fallback)
 */
export const extractLinkedInSingleCSV = async (csvFile) => {
  const text = await csvFile.text();
  const rows = await parseCSV(text);
  
  // Try mapping as a Profile.csv, but if it lacks basic keys, it might be the wrong file.
  if (rows.length > 0 && ('First Name' in rows[0] || 'Headline' in rows[0])) {
    return { profile: mapProfile(rows), positions: [], education: [], skills: { technical: [], soft: [] } };
  }
  
  throw new Error("CSV does not appear to be a valid LinkedIn Profile.csv. Please upload the entire ZIP archive.");
};
