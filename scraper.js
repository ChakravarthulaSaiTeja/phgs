const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://phgsservices.com';
const visited = new Set();
const pages = [];

async function fetchPage(url) {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error.message);
    return null;
  }
}

function extractLinks($, baseUrl) {
  const links = new Set();
  $('a[href]').each((i, elem) => {
    const href = $(elem).attr('href');
    if (!href) return;
    
    let fullUrl;
    if (href.startsWith('http')) {
      if (href.includes('phgsservices.com')) {
        fullUrl = href;
      } else {
        return;
      }
    } else if (href.startsWith('/')) {
      fullUrl = BASE_URL + href;
    } else if (href.startsWith('#')) {
      return;
    } else {
      fullUrl = new URL(href, baseUrl).href;
    }
    
    if (fullUrl.includes('phgsservices.com') && 
        !fullUrl.includes('.pdf') && 
        !fullUrl.includes('.jpg') && 
        !fullUrl.includes('.png') && 
        !fullUrl.includes('.gif') &&
        !fullUrl.includes('mailto:') &&
        !fullUrl.includes('tel:')) {
      const cleanUrl = fullUrl.split('#')[0].split('?')[0];
      links.add(cleanUrl);
    }
  });
  return Array.from(links);
}

function extractContent($) {
  const sections = [];
  let currentSection = null;
  
  $('body').find('h1, h2, h3, p, ul, ol, li').each((i, elem) => {
    const tag = elem.tagName.toLowerCase();
    const text = $(elem).text().trim();
    
    if (!text) return;
    
    if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
      if (currentSection && currentSection.content) {
        sections.push(currentSection);
      }
      currentSection = { heading: text, content: '' };
    } else if (tag === 'p') {
      if (currentSection) {
        if (currentSection.content) currentSection.content += ' ';
        currentSection.content += text;
      } else {
        sections.push({ heading: '', content: text });
      }
    } else if (tag === 'ul' || tag === 'ol') {
      const items = [];
      $(elem).find('li').each((j, li) => {
        const itemText = $(li).text().trim();
        if (itemText) items.push(itemText);
      });
      if (items.length > 0) {
        if (currentSection) {
          if (currentSection.content) currentSection.content += ' ';
          currentSection.content += items.join(' | ');
        } else {
          sections.push({ heading: '', content: items.join(' | ') });
        }
      }
    } else if (tag === 'li') {
      if (currentSection) {
        if (currentSection.content) currentSection.content += ' | ';
        currentSection.content += text;
      }
    }
  });
  
  if (currentSection && currentSection.content) {
    sections.push(currentSection);
  }
  
  return sections.filter(s => s.content.trim().length > 0);
}

async function scrapePage(url) {
  if (visited.has(url)) return;
  visited.add(url);
  
  console.log(`Scraping: ${url}`);
  const html = await fetchPage(url);
  if (!html) return;
  
  const $ = cheerio.load(html);
  const title = $('title').text().trim() || $('h1').first().text().trim();
  const pathname = new URL(url).pathname || '/';
  
  const sections = extractContent($);
  const links = extractLinks($, url);
  
  pages.push({
    page: pathname,
    title: title,
    sections: sections
  });
  
  for (const link of links) {
    if (!visited.has(link)) {
      await new Promise(resolve => setTimeout(resolve, 500));
      await scrapePage(link);
    }
  }
}

async function main() {
  console.log('Starting scrape...');
  await scrapePage(BASE_URL);
  
  const outputDir = path.join(__dirname, 'content');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const outputPath = path.join(outputDir, 'site.json');
  fs.writeFileSync(outputPath, JSON.stringify(pages, null, 2));
  console.log(`\nScraped ${pages.length} pages. Output saved to ${outputPath}`);
}

main().catch(console.error);

