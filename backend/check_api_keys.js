const http = require('http');

http.get('http://localhost:5184/api/menuitems', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const parsed = JSON.parse(data);
    console.log("Is Array?", Array.isArray(parsed));
    if (Array.isArray(parsed) && parsed.length > 0) {
       console.log("Keys of first item:", Object.keys(parsed[0]));
    } else {
       console.log("Keys of root:", Object.keys(parsed));
       if (parsed.value) {
            console.log("Keys of first item in value:", Object.keys(parsed.value[0]));
       }
    }
  });
});
