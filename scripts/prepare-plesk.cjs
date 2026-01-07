const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..'); // Project Root
const serverDir = path.join(rootDir, 'server');
const distDir = path.join(rootDir, 'dist');
const deployDir = path.join(rootDir, 'deployment-package');

console.log('📦 Preparing for Plesk Deployment...');

// 1. Clean previous deployment package
if (fs.existsSync(deployDir)) {
    console.log('Cleaning old deployment package...');
    fs.rmSync(deployDir, { recursive: true, force: true });
}
fs.mkdirSync(deployDir);

// 2. Copy Server Files
console.log('Copying Backend files...');
const serverFilesToCopy = ['package.json', 'index.js', 'routes', 'prisma'];
serverFilesToCopy.forEach(file => {
    const src = path.join(serverDir, file);
    const dest = path.join(deployDir, file);
    if (fs.existsSync(src)) {
        fs.cpSync(src, dest, { recursive: true });
    } else {
        console.warn(`Warning: ${file} not found in server directory.`);
    }
});

// 3. Copy Frontend Build (dist)
console.log('Copying Frontend build...');
if (fs.existsSync(distDir)) {
    fs.cpSync(distDir, path.join(deployDir, 'dist'), { recursive: true });
} else {
    console.error('❌ Error: dist folder not found! Run "npm run build" first.');
    process.exit(1);
}

// 4. Create .env.example
const envContent = `
PORT=3000
DATABASE_URL="file:./dev.db"
JWT_SECRET="CHANGE_THIS_SECRET_IN_PLESK"
NODE_ENV=production
`;
fs.writeFileSync(path.join(deployDir, '.env.example'), envContent.trim());

// 5. Create Database Directory (Empty)
// Plesk often needs the db file to exist or the folder to be writable
fs.mkdirSync(path.join(deployDir, 'prisma'), { recursive: true });

// 6. Copy current dev.db if exists (Optional, good for starting point)
// Note: In production you might want to start fresh or use a separate seeding script
// We will copy it as 'dev.db' so the user has something.
if (fs.existsSync(path.join(serverDir, 'prisma', 'dev.db'))) {
    console.log('Copying local database for convenience...');
    fs.copyFileSync(
        path.join(serverDir, 'prisma', 'dev.db'),
        path.join(deployDir, 'prisma', 'dev.db')
    );
}

console.log('✅ Deployment package ready at: /deployment-package');
console.log('👉 Zip this folder and upload it to Plesk!');
