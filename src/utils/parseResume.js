import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// CDN worker as specified
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// ── Section header keyword maps ──
const SECTION_HEADERS = {
  summary:        ['summary', 'about', 'objective', 'profile', 'career objective', 'about me'],
  experience:     ['experience', 'work experience', 'employment', 'work history', 'internship'],
  education:      ['education', 'academic', 'qualification', 'educational background'],
  skills:         ['skills', 'technical skills', 'technologies', 'core competencies', 'tools'],
  certifications: ['certifications', 'certificates', 'courses', 'achievements'],
  projects:       ['projects', 'personal projects', 'academic projects'],
};

// ── Text Extraction ──

export const extractTextFromPDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pages = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const lines = content.items
      .map(item => item.str)
      .filter(str => str.trim() !== '');
    pages.push(lines.join('\n'));
  }

  return pages.join('\n');
};

export const extractTextFromDOCX = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  // Strip any residual HTML tags just in case
  return result.value.replace(/<[^>]+>/g, '');
};

// ── Regex Helpers ──

const findEmail = (text) => {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : null;
};

const findPhone = (text) => {
  const indiaMatch = text.match(/(\+91|0)?[6-9]\d{9}/);
  if (indiaMatch) return indiaMatch[0];
  const intlMatch = text.match(/[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4}/);
  return intlMatch ? intlMatch[0] : null;
};

const findName = (lines) => {
  // First non-empty line that doesn't look like an email/phone/url
  for (const line of lines) {
    const clean = line.trim();
    if (!clean) continue;
    if (/[@\d{6}]/.test(clean) && clean.length < 5) continue;
    if (/^https?:\/\//.test(clean)) continue;
    if (clean.length > 1 && clean.length < 60) return clean;
  }
  return null;
};

const findHeadline = (lines) => {
  const titleKeywords = ['developer', 'engineer', 'designer', 'manager', 'intern', 'analyst', 'architect', 'lead', 'consultant', 'specialist', 'officer'];
  // Skip first line (name), scan next 6 lines
  for (let i = 1; i < Math.min(lines.length, 8); i++) {
    const lower = lines[i].toLowerCase();
    if (titleKeywords.some(kw => lower.includes(kw))) {
      return lines[i].trim();
    }
  }
  return null;
};

const findLocation = (lines) => {
  const locationKeywords = ['india', 'tamil nadu', 'karnataka', 'kerala', 'maharashtra', 'delhi', 'bangalore', 'chennai', 'mumbai', 'hyderabad', 'pune', 'kolkata'];
  // Scan first 15 lines for location indicators
  for (let i = 0; i < Math.min(lines.length, 15); i++) {
    const lower = lines[i].toLowerCase();
    const hasPincode = /\d{6}/.test(lines[i]);
    const hasLocation = locationKeywords.some(kw => lower.includes(kw));
    if (hasLocation || hasPincode) return lines[i].trim();
  }
  return null;
};

// ── Section Extractor ──

const getSectionContent = (text, sectionType) => {
  const headers = SECTION_HEADERS[sectionType];
  const lines = text.split('\n');

  let sectionStart = -1;
  let sectionEnd = lines.length;

  // Find where this section starts
  for (let i = 0; i < lines.length; i++) {
    const lower = lines[i].trim().toLowerCase();
    if (headers.some(h => lower === h || lower.startsWith(h + ':') || lower.startsWith(h + ' '))) {
      sectionStart = i + 1; // Content starts on next line
      break;
    }
  }

  if (sectionStart === -1) return null;

  // Find where the next known section starts (to determine end)
  const allHeaders = Object.values(SECTION_HEADERS).flat();
  for (let i = sectionStart; i < lines.length; i++) {
    const lower = lines[i].trim().toLowerCase();
    const isNextSection = allHeaders.some(h =>
      lower === h || lower.startsWith(h + ':')
    );
    if (isNextSection && lower !== lines[sectionStart - 1].trim().toLowerCase()) {
      sectionEnd = i;
      break;
    }
  }

  return lines.slice(sectionStart, sectionEnd)
    .filter(l => l.trim() !== '')
    .join('\n');
};

// ── Skills Extractor ──

const parseSkills = (sectionText) => {
  if (!sectionText) return [];
  // Split by commas, bullets, pipes, newlines
  return sectionText
    .split(/[,|\n•\-]/g)
    .map(s => s.trim())
    .filter(s => s.length > 1 && s.length < 50);
};

// ── Experience Extractor ──

const DATE_PATTERN = /((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\s,]+\d{4})/gi;

const parseExperience = (sectionText) => {
  if (!sectionText) return [];
  const entries = [];
  const lines = sectionText.split('\n').filter(l => l.trim());

  let current = null;
  for (const line of lines) {
    const dateMatches = line.match(DATE_PATTERN);
    const hasPresent = /present|current|till date/i.test(line);

    if (dateMatches || hasPresent) {
      if (current) {
        // If we found a date on the same object, assign period
        const allDates = line.match(DATE_PATTERN) || [];
        current.period = allDates.length >= 2
          ? `${allDates[0]} — ${allDates[1]}`
          : allDates[0]
          ? `${allDates[0]} — PRESENT`
          : 'PRESENT';
      }
    } else if (line.length > 3 && line.length < 100) {
      // Might be a role or company
      if (!current) {
        current = { id: Date.now() + entries.length, role: line.trim(), company: '', period: '', current: false, bullets: [] };
        entries.push(current);
      } else if (!current.company) {
        current.company = line.trim();
      } else {
        current.bullets.push(line.trim());
      }
    }
  }

  // Mark current jobs
  entries.forEach(e => {
    if (!e.period || /present|current/i.test(e.period)) e.current = true;
  });

  return entries.filter(e => e.role);
};

// ── Education Extractor ──

const DEGREE_KEYWORDS = ['b.e', 'b.tech', 'm.tech', 'mba', 'bca', 'mca', 'b.sc', 'm.sc', 'bachelor', 'master', 'phd', 'diploma', 'b.com', 'm.com'];

const parseEducation = (sectionText) => {
  if (!sectionText) return [];
  const lines = sectionText.split('\n').filter(l => l.trim());
  const entries = [];
  let current = null;

  for (const line of lines) {
    const lower = line.toLowerCase();
    const hasDegree = DEGREE_KEYWORDS.some(d => lower.includes(d));
    const yearMatch = line.match(/\b(19|20)\d{2}\b/);

    if (hasDegree) {
      current = { id: Date.now() + 5000 + entries.length, degree: line.trim(), school: '', year: '' };
      entries.push(current);
    } else if (current && !current.school && line.length > 5) {
      current.school = line.trim();
    }
    if (current && yearMatch) {
      current.year = `Class of ${yearMatch[0]}`;
    }
  }

  return entries.filter(e => e.degree);
};

// ── Certifications Extractor ──

const parseCertifications = (sectionText) => {
  if (!sectionText) return [];
  return sectionText.split('\n').map(l => l.trim()).filter(l => l.length > 3);
};

// ── Projects Extractor ──

const parseProjects = (sectionText) => {
  if (!sectionText) return [];
  const lines = sectionText.split('\n').filter(l => l.trim());
  const projects = [];
  let current = null;

  for (const line of lines) {
    if (line.length < 80 && !line.startsWith('-') && !line.startsWith('•')) {
      current = { id: Date.now() + 9000 + projects.length, title: line.trim(), description: '', link: '' };
      projects.push(current);
    } else if (current) {
      current.description += (current.description ? ' ' : '') + line.replace(/^[-•]\s*/, '').trim();
    }
  }

  return projects.filter(p => p.title);
};

// ── Master Parser ──

export const parseResumeText = (rawText) => {
  const lines = rawText.split('\n').filter(l => l.trim() !== '');
  const detected = {};
  const missing = [];

  // Basic fields
  const name = findName(lines);
  if (name) detected.name = name; else missing.push('Name');

  const email = findEmail(rawText);
  if (email) detected.email = email; else missing.push('Email');

  const phone = findPhone(rawText);
  if (phone) detected.phone = phone; else missing.push('Phone');

  const location = findLocation(lines);
  if (location) detected.location = location; else missing.push('Location');

  const title = findHeadline(lines);
  if (title) detected.title = title; else missing.push('Headline / Job Title');

  // Sections
  const summaryText = getSectionContent(rawText, 'summary');
  if (summaryText) detected.summary = summaryText; else missing.push('Summary / About');

  const skillsText = getSectionContent(rawText, 'skills');
  const skills = parseSkills(skillsText);
  if (skills.length > 0) detected.technicalSkills = skills; else missing.push('Skills');

  const expText = getSectionContent(rawText, 'experience');
  const experience = parseExperience(expText);
  if (experience.length > 0) detected.experience = experience; else missing.push('Experience');

  const eduText = getSectionContent(rawText, 'education');
  const education = parseEducation(eduText);
  if (education.length > 0) detected.education = education; else missing.push('Education');

  const certText = getSectionContent(rawText, 'certifications');
  const certifications = parseCertifications(certText);
  if (certifications.length > 0) detected.certifications = certifications; else missing.push('Certifications');

  const projText = getSectionContent(rawText, 'projects');
  const projects = parseProjects(projText);
  if (projects.length > 0) detected.projects = projects; else missing.push('Projects');

  const totalFields = Object.keys(detected).length + missing.length;
  const confidence = Math.round((Object.keys(detected).length / totalFields) * 100);

  return { detected, missing, confidence };
};

// ── Master Entry Point ──

export const parseResumeFile = async (file) => {
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('File is too large. Max size is 5MB.');
  }

  let rawText = '';

  if (file.name.endsWith('.pdf')) {
    rawText = await extractTextFromPDF(file);
  } else if (file.name.endsWith('.docx')) {
    rawText = await extractTextFromDOCX(file);
  } else {
    throw new Error('Unsupported file type. Please upload a .pdf or .docx file.');
  }

  if (!rawText || rawText.trim().length < 50) {
    throw new Error('Could not extract readable text from this file. Please try a different resume.');
  }

  return parseResumeText(rawText);
};
