import { Client, Databases } from 'appwrite';

const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject('696cc73500312d213cc4');

const databases = new Databases(client);

const DB_ID = '696cc77f003a45278198';
const COLLECTIONS = ['notices', 'faculty'];

async function listDocuments(collectionId) {
  try {
    const res = await databases.listDocuments(DB_ID, collectionId);
    console.log(`Collection: ${collectionId} — documents: ${res.documents.length}`);
    if (res.documents.length > 0) console.log('First doc:', res.documents[0]);
  } catch (err) {
    console.error(`Failed to list documents for ${collectionId}:`, err.message || err);
  }
}

(async () => {
  for (const c of COLLECTIONS) await listDocuments(c);
})();
