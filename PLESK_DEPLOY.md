# Plesk Deployment Instructions

The application is fully prepared for your Plesk server. Follow these steps to go live.

## 1. Prepare Files
I have updated your frontend to automatically detect the production environment.
-   **Frontend Assets**: Located in `server/dist`.
-   **Backend Code**: Located in the `server` folder.
-   **Database Link**: [database.sql](file:///c:/Users/User1/.gemini/antigravity/brain/708bec98-5c4c-44f5-ac23-5d9c73ca048a/database.sql)

## 2. Server Setup (Plesk)
1.  **Node.js Extension**: Ensure Node.js is enabled in Plesk.
2.  **Upload**: Upload the entire content of the `server` directory (including the `dist` folder) to your application root on Plesk.
3.  **App Root**: Set the "Document Root" to your application's public folder or root as per your Node.js settings.
4.  **Startup File**: Set the "Application Startup File" to `index.js`.
5.  **Environment Variables**: In the Plesk Node.js settings, add:
    -   `DATABASE_URL`: `mysql://[user]:[pass]@[host]:3306/[dbname]`
    -   `JWT_SECRET`: `[your-secret-key]`
    -   `PORT`: `5000` (Plesk usually manages this automatically).

## 3. Database Activation
1.  **Create Database**: In Plesk, create a new MySQL database and user.
2.  **Import SQL**: Open **phpMyAdmin** for your new database and import the generated [database.sql](file:///c:/Users/User1/.gemini/antigravity/brain/708bec98-5c4c-44f5-ac23-5d9c73ca048a/database.sql).
3.  **Connect**: Update the `DATABASE_URL` in your Plesk environment variables with the new credentials.

## 4. Apache Configuration (.htaccess)
In many Plesk environments, Apache may try to handle routes before Node.js. To prevent this and ensure `/api` works correctly, I've created a **[.htaccess](file:///c:/Users/User1/Downloads/my-Antigravity-fullstack (1)/my-Antigravity-fullstack/server/.htaccess)** file in your `server` folder.
1.  Upload the `.htaccess` file to your application's root directory on Plesk (usually the same folder as `index.js`).

## 5. Final Troubleshooting
If you still see "no data":
1.  **Open Browser Console**: Press F12. If you see "404" for `/api/content/home`, it means the API route is being intercepted by Apache or the wrong Document Root is set.
2.  **Verify Document Root**: In Plesk, ensure "Document Root" is set to the folder where `index.js` is, **NOT** the `dist` folder. The Node app handles serving the `dist` files itself.
3.  **Clear Cache**: Hard refresh with `Ctrl + F5`.
