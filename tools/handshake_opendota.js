const fs = require('fs');
const https = require('https');

async function testHandshake() {
    console.log("🚀 Starting Handshake: OpenDota (Node.js)");
    
    https.get('https://api.opendota.com/api/heroes', (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
            if (res.statusCode === 200) {
                const heroes = JSON.parse(data);
                console.log(`✅ Success! Found ${heroes.length} heroes.`);
                if (!fs.existsSync('.tmp')) fs.mkdirSync('.tmp');
                fs.writeFileSync('.tmp/hero_sample.json', JSON.stringify(heroes.slice(0, 3), null, 2));
                process.exit(0);
            } else {
                console.log(`❌ Failed: HTTP ${res.statusCode}`);
                process.exit(1);
            }
        });
    }).on('error', (err) => {
        console.log(`❌ Error: ${err.message}`);
        process.exit(1);
    });
}

testHandshake();
