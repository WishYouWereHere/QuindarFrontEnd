# React + TypeScript + Vite

# To install this project:

Use npm install

# To run this project:

Use npm run dev

# Descriptions of components

Hooks
useQueryCSVData - Call to backend endpoint to retrieve CSV data
useTestQueryBackend - Call to backend endpoint to verify functional CORS

App.tsx file
App_test.tsx - Verify initial setup of React project
App.tsx - Creates an MUI table and uses a useEffect to query backend. The useEffect is ran upon initial load of the page. useState allows the setting of data from response.json to be loaded into the MUI table.

# Improvements

Enable the use of CSRF tokens in a deployed environment.
Move MUI table into a component for better encapuslation of App.tsx.
