const http = require('http');
setTimeout(() => {
  http.get('http://localhost:3003', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const discoverIdx = data.indexOf('id="discover"');
      if (discoverIdx > 0) {
        console.log('=== FULL DISCOVER SECTION (5000 chars) ===');
        console.log(data.substring(discoverIdx, discoverIdx + 5000));
      }
    });
  }).on('error', e => console.error('Error:', e.message));
}, 3000);