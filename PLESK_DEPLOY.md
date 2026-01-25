# Plesk Deployment Instructions

The application is fully prepared for your Plesk server. Follow these steps to go live.

## 1. Prepare Files
I have prepared a complete deployment package for you:
-   **Deployment Package**: `plesk_deployment.zip` (located in the root folder).
-   **Contents**: Includes the built frontend (`dist`), backend code, and Database schemas.

## 2. Server Setup (Plesk)
1.  **Upload**: Upload the `plesk_deployment.zip` to your application root (e.g., `httpdocs`) on Plesk and **Extract** it.
2.  **Node.js Settings**: 
    -   **Node.js Version**: Select 18 or 20.
    -   **Package.json**: Ensure it point to the extracted `package.json`.
    -   **Application Startup File**: Set it to `index.js`.
3.  **Install Dependencies**: Click "NPM Install" in Plesk. I've added a `postinstall` script that will automatically handle your database setup (Prisma generation).
5.  **Environment Variables**: In the Plesk Node.js settings, add:
    -   `DATABASE_URL`: `mysql://[user]:[pass]@[host]:3306/[dbname]`
    -   `JWT_SECRET`: `[your-secret-key]`
    -   `PORT`: `5000` (Plesk usually manages this automatically).

## 3. Database Activation (MySQL 5.5 Compatible)
1.  **Create Database**: In Plesk, create a new MySQL database and user.
2.  **Import SQL**: Open **phpMyAdmin** for your new database and import the **[database_export.sql](file:///c:/Users/User1/Desktop/Midi_React/server/database_export.sql)** file. I have ensured this file is compatible with MySQL 5.5.
3.  **Connect**: Update the `DATABASE_URL` in your Plesk environment variables with the new credentials.

## 4. Apache Configuration (.htaccess)
In many Plesk environments, Apache may try to handle routes before Node.js. To prevent this and ensure `/api` works correctly, I've created a **[.htaccess](file:///c:/Users/User1/Downloads/my-Antigravity-fullstack (1)/my-Antigravity-fullstack/server/.htaccess)** file in your `server` folder.
1.  Upload the `.htaccess` file to your application's root directory on Plesk (usually the same folder as `index.js`).

## 5. Final Troubleshooting
If you still see "no data":
1.  **Open Browser Console**: Press F12. If you see "404" for `/api/content/home`, it means the API route is being intercepted by Apache or the wrong Document Root is set.
2.  **Verify Document Root**: In Plesk, ensure "Document Root" is set to the folder where `index.js` is, **NOT** the `dist` folder. The Node app handles serving the `dist` files itself.
3.  **Clear Cache**: Hard refresh with `Ctrl + F5`.
