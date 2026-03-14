const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); // path सही होना चाहिए

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "booking-app-72461.appspot.com" // ← अपने Firebase bucket name
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

// Image path से URL fetch करने का function
async function getImageUrl(imagePath) {
  try {
    const file = bucket.file(imagePath);
    const [url] = await file.getSignedUrl({
      action: "read",
      expires: "03-01-2030"
    });
    return url;
  } catch (err) {
    return "Image not found";
  }
}

async function fetchDataWithImages() {
  const snapshot = await db.collection("properties").get(); // अपने Firestore collection
  for (const doc of snapshot.docs) {
    const data = doc.data();
    let imageUrl = "";
    if (data.image) {
      imageUrl = await getImageUrl(data.image);
    }
    console.log({
      name: data.name || "",
      price: data.price || "",
      imageUrl
    });
  }
}

fetchDataWithImages();