import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set worker source for PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

/**
 * Extracts text from a PDF file
 */
export const extractTextFromPDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join(' ') + '\n';
  }
  
  return fullText;
};

/**
 * Extracts text from a DOCX file
 */
export const extractTextFromDOCX = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
};

/**
 * Heuristic parser for resume text
 */
export const parseResumeText = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  
  const profile = {
    name: '',
    title: '',
    email: '',
    phone: '',
    summary: '',
    technicalSkills: [],
    softSkills: [],
    experience: [],
    education: [],
    projects: []
  };

  // Simple Name/Title heuristic (first few lines)
  if (lines.length > 0) profile.name = lines[0];
  if (lines.length > 1) profile.title = lines[1];

  // Email regex
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) profile.email = emailMatch[0];

  // Phone regex (simple)
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  if (phoneMatch) profile.phone = phoneMatch[0];

  // Section markers
  const sections = {
    EXPERIENCE: ['EXPERIENCE', 'WORK HISTORY', 'EMPLOYMENT'],
    EDUCATION: ['EDUCATION', 'ACADEMIC'],
    SKILLS: ['SKILLS', 'TECHNOLOGIES', 'ABILITIES'],
    SUMMARY: ['SUMMARY', 'OBJECTIVE', 'PROFILE'],
    PROJECTS: ['PROJECTS', 'KEY PROJECTS']
  };

  let currentSection = '';
  let sectionContent = [];

  lines.forEach(line => {
    const upperLine = line.toUpperCase();
    let foundNewSection = false;

    for (const [key, markers] of Object.entries(sections)) {
      if (markers.some(m => upperLine.includes(m))) {
        currentSection = key;
        foundNewSection = true;
        break;
      }
    }

    if (!foundNewSection && currentSection) {
      // Process lines based on current section
      if (currentSection === 'SUMMARY') {
        profile.summary += (profile.summary ? ' ' : '') + line;
      } else if (currentSection === 'SKILLS') {
        const skillsPool = line.split(/[,|•]/).map(s => s.trim()).filter(s => s.length > 1);
        profile.technicalSkills.push(...skillsPool);
      }
      // Note: Full parsing for Exp/Edu/Proj is complex and usually requires NLP.
      // This is a simplified heuristic version.
    }
  });

  // Unique the skills
  profile.technicalSkills = [...new Set(profile.technicalSkills)].slice(0, 15);
  
  return profile;
};
