const fs = require('fs');
const path = require('path');

const appDirectory = path.join(process.cwd(), 'app');
const outputFile = path.join(process.cwd(), 'lib', 'search-index-generated.json');

// A mapping of known route paths to their readable titles
const routeTitles = {
  '/': 'Seyyone Home',
  '/about': 'About Us',
  '/about/life-at-seyyone': 'Life at Seyyone',
  '/about/testimonials': 'Client Testimonials',
  '/medical/medical-record-summarization': 'Medical Record Summarization',
  '/medical/medical-scribe': 'Medical Scribe',
  '/medical/medical-billing': 'Medical Billing',
  '/medical/peer-review-summary': 'Peer Review Summary',
  '/medical/aps-summary': 'APS Summary',
  '/medical/ehr-emr': 'EHR/EMR Services',
  '/medical/medical-transcription': 'Medical Transcription',
  '/technology/software-services': 'Software Services',
  '/technology/cloud-solutions': 'Cloud Solutions',
  '/technology/ai-ml-solutions': 'AI/ML Solutions',
  '/technology/mobile-solutions': 'Mobile Solutions',
  '/technology/talent-management': 'Talent Management',
  '/technology/remote-hardware-infra': 'Remote Hardware Infra',
  '/technology/analytics-reporting': 'Analytics & Reporting',
  '/insights': 'Insights & Resources',
  '/careers': 'Careers',
  '/contact': 'Contact Us',
  '/faq': 'Frequently Asked Questions',
  '/hipaa-compliance': 'HIPAA Compliance',
  '/privacy-policy': 'Privacy Policy'
};

function formatTitle(routePath) {
  if (routeTitles[routePath]) return routeTitles[routePath];
  const parts = routePath.split('/').filter(Boolean);
  if (parts.length === 0) return 'Seyyone Home';
  const lastPart = parts[parts.length - 1];
  return lastPart.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function getCategory(routePath) {
  if (routePath.startsWith('/medical')) return 'Medical Services';
  if (routePath.startsWith('/technology')) return 'Technology';
  if (routePath.startsWith('/about')) return 'About';
  if (routePath.startsWith('/insights')) return 'Insights';
  if (routePath.startsWith('/careers')) return 'Careers';
  return 'Page';
}

function stripJSX(code) {
  // Match JSX return blocks ending with `<` or JSX fragment (`return (<`) so `return () => ...` cleanups never match
  const exportIdx = code.indexOf('export default function');
  const searchFrom = exportIdx !== -1 ? exportIdx : 0;
  const jsxReturnPattern = /\n\s*return\s*\(\s*(?=<)/;
  const relReturnMatch = code.slice(searchFrom).search(jsxReturnPattern);
  const returnMatch = relReturnMatch !== -1 ? searchFrom + relReturnMatch : code.search(jsxReturnPattern);
  const preReturn = returnMatch !== -1 ? code.substring(0, returnMatch) : '';
  let jsxPart = returnMatch !== -1 ? code.substring(returnMatch) : code;

  // Extract meaningful string literals from data arrays (e.g. specialties, FAQs, features, benefits)
  const dataStrings = [];
  const cleanPreReturn = preReturn
    .replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '')
    .replace(/import\s+['"][^'"]+['"];?/g, '');
  const stringRegex = /(['"`])((?:\\.|(?!\1).){3,})\1/g;
  let match;
  while ((match = stringRegex.exec(cleanPreReturn)) !== null) {
    const str = match[2].trim();
    if (
      !str.startsWith('http') &&
      !str.startsWith('@/') &&
      !str.startsWith('text-') &&
      !str.startsWith('bg-') &&
      !str.includes('schema.org') &&
      str !== 'use client' &&
      str !== 'FAQPage' &&
      str !== 'Question' &&
      str !== 'Answer'
    ) {
      dataStrings.push(str);
    }
  }

  // Remove JSX attributes
  jsxPart = jsxPart.replace(/[a-zA-Z\-]+\s*=\s*['"][^'"]*['"]/g, ' ');
  jsxPart = jsxPart.replace(/[a-zA-Z\-]+\s*=\s*\{[^}]*\}/g, ' ');
  // Remove JSX tags (including empty fragments <> and </>)
  let text = jsxPart.replace(/<[^>]*>/g, ' ');
  // Remove curly braces code blocks
  text = text.replace(/\{[^}]+\}/g, ' ');
  // Remove leftover punctuation
  text = text.replace(/\b(?:return|export|default|function|className)\b/g, ' ');
  text = text.replace(/[;()=>&|!]/g, ' ');

  // Combine JSX text and pre-return content strings
  text = `${text} ${dataStrings.join(' ')}`.replace(/\s+/g, ' ').trim();
  
  return text;
}

const searchDocuments = [];

function crawlDirectory(dir, currentRoute = '') {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Ignore [id] dynamic routes for static generation
      if (!file.startsWith('[')) {
        crawlDirectory(fullPath, `${currentRoute}/${file}`);
      }
    } else if (file === 'page.tsx') {
      const content = fs.readFileSync(fullPath, 'utf8');
      const routePath = currentRoute === '' ? '/' : currentRoute;
      
      const cleanText = stripJSX(content);
      
      if (cleanText.length > 50) {
        searchDocuments.push({
          id: routePath,
          title: formatTitle(routePath),
          snippet: cleanText.substring(0, 150) + '...',
          content: cleanText,
          url: routePath,
          category: getCategory(routePath)
        });
      }
    }
  }
}

function parseJSONData() {
  // Parse Active Jobs only (exclude closed/inactive past openings from global search)
  const jobsPath = path.join(process.cwd(), 'data', 'career', 'jobs.json');
  if (fs.existsSync(jobsPath)) {
    const jobs = JSON.parse(fs.readFileSync(jobsPath, 'utf8'));
    jobs
      .filter(job => job.status !== 'inactive')
      .forEach(job => {
        const content = `${job.description} ${job.requirements.join(' ')}`;
        searchDocuments.push({
          id: `job-${job.id}`,
          title: `${job.title} - Career`,
          snippet: job.description.substring(0, 150) + '...',
          content: content,
          url: `/careers/jobs/${job.id}`,
          category: 'Careers'
        });
      });
  }

  // Parse Blogs
  const blogsPath = path.join(process.cwd(), 'data', 'insights', 'blogs.json');
  if (fs.existsSync(blogsPath)) {
    const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
    blogs.forEach(blog => {
      const faqText = Array.isArray(blog.faqs)
        ? blog.faqs.map(f => `${f.question} ${f.answer}`).join(' ')
        : '';
      const content = `${blog.content} ${faqText}`.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      searchDocuments.push({
        id: `blog-${blog.id}`,
        title: blog.title,
        snippet: blog.excerpt,
        content: content,
        url: `/insights/${blog.id}`,
        category: 'Insights'
      });
    });
  }
}

console.log('Generating search index...');
crawlDirectory(appDirectory);
parseJSONData();

fs.writeFileSync(outputFile, JSON.stringify(searchDocuments, null, 2));
console.log(`Generated search index with ${searchDocuments.length} pages and items.`);
