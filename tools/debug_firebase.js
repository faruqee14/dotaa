const admin = require('firebase-admin');
const fs = require('fs');

async function testFirebase() {
    try {
        const envContent = fs.readFileSync('.env', 'utf8');
        const pathMatch = envContent.match(/FIREBASE_ADMIN_CONFIG_PATH=(.*)/);
        const serviceAccountPath = pathMatch ? pathMatch[1].trim() : null;
        const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });

        const db = admin.firestore();
        const testRef = db.collection('_handshake').doc('verification');
        await testRef.set({ status: 'test' });
        console.log("SUCCESS");
    } catch (error) {
        console.log("ERROR_START");
        console.log(error.message);
        console.log("ERROR_END");
        process.exit(1);
    }
}
testFirebase();
