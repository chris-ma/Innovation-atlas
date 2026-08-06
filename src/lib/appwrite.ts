import { Account, Client, Databases } from 'appwrite';

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT as string | undefined;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID as string | undefined;

export const APPWRITE_DATABASE_ID = (import.meta.env.VITE_APPWRITE_DATABASE_ID as string | undefined) ?? 'innovation_atlas';

export const COLLECTIONS = {
  studios: 'studios',
  stages: 'stages',
  gateCriteria: 'gate_criteria',
  evidence: 'evidence',
  notes: 'notes',
  libraryItems: 'library_items',
} as const;

// True once real Appwrite credentials are present. Every hook/page in this app
// checks this before attempting a live read/write, and falls back to the mock
// data in src/data/mock*.ts with a "Connect Appwrite" banner when it's false —
// see docs/APPWRITE_SETUP.md for what to configure to turn this on.
export function isAppwriteConfigured(): boolean {
  return Boolean(endpoint && projectId);
}

const client = new Client();
if (endpoint && projectId) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const appwriteClient = client;
export const account = new Account(client);
export const databases = new Databases(client);
