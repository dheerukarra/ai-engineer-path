// Paste your Firebase web app settings here (see SETUP.md, step "Connect cloud save").
// These values are not secrets: they only identify your Firebase project.
// Your data is protected by the sign-in and by firestore.rules, not by hiding these.
export const firebaseConfig = {
  apiKey: 'AIzaSyDtlrpyc7a4JFjTMPJ0MggnVjBKwxBxNzM',
  authDomain: 'ai-engineer-path-f2105.firebaseapp.com',
  projectId: 'ai-engineer-path-f2105',
  appId: '1:813000839455:web:2a7e28a7f252e82b1b202a',
};

export const isCloudConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
