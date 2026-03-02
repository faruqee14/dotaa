const admin = require('firebase-admin');
const fs = require('fs');

async function testFirebase() {
    console.log("🚀 Starting Handshake: Firebase Admin");

    // Read from .env manually to get config path
    const envContent = fs.readFileSync('.env', 'utf8');
    const pathMatch = envContent.match(/FIREBASE_ADMIN_CONFIG_PATH=(.*)/);
    const serviceAccountPath = pathMatch ? pathMatch[1].trim() : null;

    if (!serviceAccountPath) {
        console.error("❌ Error: FIREBASE_ADMIN_CONFIG_PATH not found in .env");
        process.exit(1);
    }

    try {
        const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });

        const db = admin.firestore();
        console.log("📡 Connecting to Firestore...");

        // Simple write/read test
        const testRef = db.collection('_handshake').doc('verification');
        await testRef.set({
            status: 'online',
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            message: 'Handshake successful'
        });

        const doc = await testRef.get();
        if (doc.exists) {
            console.log("✅ Success! Firebase Admin can write and read from Firestore.");
            console.log("Data:", doc.data());
            process.exit(0);
        } else {
            console.error("❌ Failed: Document not found after write.");
            process.exit(1);
        }
    } catch (error) {
        console.error("❌ Firebase Error:", error.message);
        process.exit(1);
    }
}

testFirebase();
