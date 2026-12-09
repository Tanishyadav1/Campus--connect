const http = require('http');
setTimeout(() => {
  http.get('http://localhost:3003', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const discoverIdx = data.indexOf('id="discover"');
      if (discoverIdx > 0) {
        const section = data.substring(discoverIdx, discoverIdx + 3000);
        const countIdx = section.indexOf('aria-live="polite"');
        if (countIdx > 0) {
          const snippet = section.substring(countIdx, countIdx + 500);
          console.log('Count element:');
          console.log(snippet);
          const match = snippet.match(/(\d+)/);
          console.log('Match:', match);
        }
      }
    });
  }).on('error', e => console.error('Error:', e.message));
}, 3000);