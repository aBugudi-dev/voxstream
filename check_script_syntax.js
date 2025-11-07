const fs = require('fs');
const path = 'c:\\Users\\bugud\\Desktop\\VOXSTREAM\\Index.html';
const html = fs.readFileSync(path,'utf8');
const m = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
if(!m){ console.error('No <script> tag found'); process.exit(2); }
const script = m[1];
try{
  // Try to create a function to validate syntax
  new Function(script);
  console.log('OK: inline script parsed without syntax errors');
}catch(e){
  console.error('Syntax error when parsing inline script:');
  console.error(e && e.stack ? e.stack : e);
  // Try to locate approximate line in HTML
  const before = html.slice(0, html.indexOf(m[0]));
  const lineOffset = before.split('\n').length;
  console.error('\nApproximate location in file: line', lineOffset + (e && e.lineNumber? e.lineNumber : 'unknown'));
  process.exit(1);
}
