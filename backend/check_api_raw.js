const http = require('http');

http.get('http://localhost:5184/api/menuitems', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log("RAW STRING LENGTH:", data.length);
    console.log("FIRST 500 CHARS:", data.substring(0, 500));
  });
});
