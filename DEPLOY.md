# Deployment Instructions

Your website has been built and is ready for deployment. The production-ready files are located in the `dist/` directory.

## How to Deploy

### Option 1: Shared Hosting (cPanel, Apache, etc.)
1.  Upload the **contents** of the `dist/` folder to your hosting provider (usually via FTP or File Manager).
2.  Ensure the `.htaccess` file (included in the build) is also uploaded. This file is crucial for the routing to work correctly on Apache servers.

### Option 2: Netlify
1.  Drag and drop the `dist/` folder into the Netlify deployment area.
2.  The `_redirects` file (included in the build) will automatically handle the routing configuration.

### Option 3: Vercel
1.  Connect your repository or upload the project.
2.  Set the "Output Directory" to `dist`.
3.  Vercel usually detects Vite projects automatically.

## Important Note regarding Routing
Since this is a Single Page Application (SPA) using React Router, all requests to non-existent files must be redirected to `index.html`. The included `.htaccess` and `_redirects` files handle this for Apache and Netlify respectively.
