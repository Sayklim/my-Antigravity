# How to Deploy to Plesk (Node.js)

This guide assumes you have a Plesk server with the **Node.js** extension installed.

## 1. Prepare the Files
We have already created a special folder for deployment.
1.  Go to `c:\Users\User1\Desktop\my-Antigravity-with_editor\deployment-package`.
2.  **Zip** the contents of this folder (Select all files -> Right Click -> Send to -> Compressed (zipped) folder). Call it `deploy.zip`.

## 2. Upload to Plesk
1.  Login to your Plesk Control Panel.
2.  Go to **Domains** -> **[Your Domain]** -> **File Manager**.
3.  Upload `deploy.zip` to the root directory (usually `httpdocs`).
4.  **Extract** the zip file. Overwrite existing files if necessary.

## 3. Configure Node.js in Plesk
1.  Go to **Domains** -> **[Your Domain]** -> **Node.js**.
2.  **Enable Node.js**.
3.  **App Root**: Set to `./` (or wherever you extracted the files, e.g., `/httpdocs`).
4.  **Application Startup File**: Set to `index.js`.
5.  **Run NPM Install**: Click the "NPM Install" button. This will install the dependencies on the server.

## 4. Database Setup (SQLite)
Since we are using SQLite, the database file `dev.db` is already included in the upload (in `prisma/dev.db`).
*Important*: Ensure the `prisma` folder has **Write Permissions** so the app can save data.
1.  In File Manager, find the `prisma` folder.
2.  Click on permissions/lock icon.
3.  Grant "Modify/Write" permissions to the system user.

## 5. Environment Variables
1.  In the File Manager, rename `.env.example` to `.env`.
2.  Edit `.env`:
    - `JWT_SECRET`: Change this to a random secure string.
    - `DATABASE_URL`: Ensure it stays as `"file:./prisma/dev.db"`.
    - `PORT`: Leave it as is (Plesk usually handles the port mapping automatically via Passenger, but 3000 is a safe default).

## 6. Start the App
1.  Go back to the **Node.js** screen.
2.  Click **Restart Application**.

Your app should now be live!
