import { Client, Account, Databases, Storage } from 'appwrite';

const client = new Client();

client
    .setEndpoint('https://cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('696cc73500312d213cc4'); // Replace with your Project ID from Appwrite Console

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);