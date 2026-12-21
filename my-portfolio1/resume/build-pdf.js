// Turns resume/resume.html into public/Rajasekaran_Karthik_Resume.pdf.
// Run from the my-portfolio1 folder: node resume/build-pdf.js  (needs Playwright)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'resume.html'));
  await page.pdf({
    path: path.join(__dirname, '..', 'public', 'Rajasekaran_Karthik_Resume.pdf'),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log('Wrote public/Rajasekaran_Karthik_Resume.pdf');
})();
