const http = require('http');

http.get('http://localhost:5184/api/menuitems', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log(JSON.parse(data)[0]);
  });
});
