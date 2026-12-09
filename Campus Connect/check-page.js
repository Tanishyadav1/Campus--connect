const http = require('http');
setTimeout(() => {
  http.get('http://localhost:3003', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Status:', res.statusCode);
      const discoverIdx = data.indexOf('id="discover"');
      if (discoverIdx > 0) {
        console.log('Discover section found at:', discoverIdx);
        console.log('Context:', data.substring(discoverIdx, discoverIdx + 500));
      }
      const allActivitiesIdx = data.indexOf('All Activities');
      if (allActivitiesIdx > 0) {
        console.log('All Activities found at:', allActivitiesIdx);
        console.log('Context:', data.substring(allActivitiesIdx - 100, allActivitiesIdx + 200));
      } else {
        console.log('All Activities NOT FOUND in HTML');
      }
      const countIdx = data.indexOf('activities found');
      if (countIdx > 0) {
        console.log('activities found at:', countIdx);
        console.log('Context:', data.substring(countIdx - 100, countIdx + 100));
      }
      const countIdx2 = data.indexOf('activity found');
      if (countIdx2 > 0) {
        console.log('activity found at:', countIdx2);
        console.log('Context:', data.substring(countIdx2 - 100, countIdx2 + 100));
      }
    });
  }).on('error', e => console.error('Error:', e.message));
}, 3000);