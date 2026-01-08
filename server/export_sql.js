const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const fs = require('fs');

const escape = (str) => {
  if (str === null || str === undefined) return 'NULL';
  if (typeof str === 'number') return str;
  if (typeof str === 'boolean') return str ? 1 : 0;
  if (typeof str === 'object') return `'${JSON.stringify(str).replace(/'/g, "''").replace(/\\/g, "\\\\")}'`;
  return `'${str.replace(/'/g, "''").replace(/\\/g, "\\\\")}'`;
};

async function main() {
  let sql = `-- Database Export for MySQL 5.5\n\n`;

  // 1. Create Tables (MySQL 5.5 Compatible)
  // - Use TIMESTAMP instead of DATETIME for columns with DEFAULT CURRENT_TIMESTAMP
  // - Add ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci

  sql += `
CREATE TABLE IF NOT EXISTS User (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(191) UNIQUE NOT NULL,
  password VARCHAR(191) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  \`key\` VARCHAR(191) UNIQUE NOT NULL,
  value LONGTEXT NOT NULL,
  updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ContactMessage (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  email VARCHAR(191) NOT NULL,
  subject VARCHAR(191),
  message TEXT NOT NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  \`read\` BOOLEAN NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Subscriber (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(191) UNIQUE NOT NULL,
  active BOOLEAN NOT NULL DEFAULT 1,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rating INT NOT NULL,
  comment TEXT,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS News (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  date VARCHAR(191) NOT NULL,
  status VARCHAR(191) NOT NULL,
  summary TEXT NOT NULL,
  image LONGTEXT NOT NULL,
  content LONGTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Sector (
  id VARCHAR(191) PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  \`desc\` TEXT NOT NULL,
  image LONGTEXT NOT NULL,
  subSectors LONGTEXT NOT NULL,
  stats LONGTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
\n`;

  // 2. Export Data
  const users = await prisma.user.findMany();
  for (const r of users) {
    sql += `INSERT INTO User (id, username, password) VALUES (${r.id}, ${escape(r.username)}, ${escape(r.password)});\n`;
  }

  const sectors = await prisma.sector.findMany();
  for (const r of sectors) {
    // Handle raw JSON strings coming from DB for subSectors/stats
    const sub = typeof r.subSectors === 'string' ? r.subSectors : JSON.stringify(r.subSectors);
    const stats = typeof r.stats === 'string' ? r.stats : JSON.stringify(r.stats);
    sql += `INSERT INTO Sector (id, name, \`desc\`, image, subSectors, stats) VALUES (${escape(r.id)}, ${escape(r.name)}, ${escape(r.desc)}, ${escape(r.image)}, ${escape(sub)}, ${escape(stats)});\n`;
  }

  const news = await prisma.news.findMany();
  for (const r of news) {
    sql += `INSERT INTO News (id, title, date, status, summary, image, content) VALUES (${r.id}, ${escape(r.title)}, ${escape(r.date)}, ${escape(r.status)}, ${escape(r.summary)}, ${escape(r.image)}, ${escape(r.content)});\n`;
  }

  const content = await prisma.content.findMany();
  for (const r of content) {
    sql += `INSERT INTO Content (id, \`key\`, value, updatedAt) VALUES (${r.id}, ${escape(r.key)}, ${escape(r.value)}, '${new Date(r.updatedAt).toISOString().slice(0, 19).replace('T', ' ')}');\n`;
  }

  // Write directly to file to ensure UTF-8 encoding
  const outputPath = 'c:/Users/User1/.gemini/antigravity/brain/708bec98-5c4c-44f5-ac23-5d9c73ca048a/database.sql';
  fs.writeFileSync(outputPath, sql, 'utf8');
  console.log(`Database export written to ${outputPath}`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
