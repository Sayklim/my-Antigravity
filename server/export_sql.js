require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });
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
  sql += `
CREATE TABLE IF NOT EXISTS User (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(191) UNIQUE NOT NULL,
  email VARCHAR(191) UNIQUE NOT NULL DEFAULT 'admin@midi.gov.et',
  password VARCHAR(191) NOT NULL,
  role VARCHAR(191) NOT NULL DEFAULT 'ADMIN'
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

CREATE TABLE IF NOT EXISTS Sector (
  id VARCHAR(191) PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  \`desc\` TEXT NOT NULL,
  image LONGTEXT NOT NULL,
  subSectors LONGTEXT NOT NULL,
  stats LONGTEXT NOT NULL,
  address VARCHAR(191),
  phone VARCHAR(191),
  email VARCHAR(191),
  website VARCHAR(191)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS News (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  date VARCHAR(191) NOT NULL,
  status VARCHAR(191) NOT NULL,
  summary TEXT NOT NULL,
  image LONGTEXT NOT NULL,
  content LONGTEXT,
  category VARCHAR(191) NOT NULL DEFAULT 'HEAD_OFFICE',
  isArchived BOOLEAN NOT NULL DEFAULT 0,
  sectorId VARCHAR(191),
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY sectorId_idx (sectorId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Comment (
  id INT AUTO_INCREMENT PRIMARY KEY,
  newsId INT NOT NULL,
  name VARCHAR(191) NOT NULL,
  content TEXT NOT NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY newsId_idx (newsId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS NewsRating (
  id INT AUTO_INCREMENT PRIMARY KEY,
  newsId INT NOT NULL,
  rating INT NOT NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY newsId_rating_idx (newsId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS InformationCenter (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  summary TEXT,
  description LONGTEXT,
  category VARCHAR(191),
  resources LONGTEXT,
  link VARCHAR(191),
  type VARCHAR(191),
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ImpactScenario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  summary TEXT,
  content LONGTEXT,
  images LONGTEXT,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS KoboForm (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  description TEXT,
  assetUid VARCHAR(191) UNIQUE NOT NULL,
  isActive BOOLEAN NOT NULL DEFAULT 1,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS Download (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  description TEXT,
  fileUrl VARCHAR(191) NOT NULL,
  category VARCHAR(191),
  size VARCHAR(191),
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
\n`;

  // 2. Export Data
  const formatTime = (d) => `'${new Date(d).toISOString().slice(0, 19).replace('T', ' ')}'`;

  const users = await prisma.user.findMany();
  for (const r of users) {
    sql += `INSERT INTO User (id, username, email, password, role) VALUES (${r.id}, ${escape(r.username)}, ${escape(r.email)}, ${escape(r.password)}, ${escape(r.role)});\n`;
  }

  const sectors = await prisma.sector.findMany();
  for (const r of sectors) {
    const sub = typeof r.subSectors === 'string' ? r.subSectors : JSON.stringify(r.subSectors);
    const stats = typeof r.stats === 'string' ? r.stats : JSON.stringify(r.stats);
    sql += `INSERT INTO Sector (id, name, \`desc\`, image, subSectors, stats, address, phone, email, website) VALUES (${escape(r.id)}, ${escape(r.name)}, ${escape(r.desc)}, ${escape(r.image)}, ${escape(sub)}, ${escape(stats)}, ${escape(r.address)}, ${escape(r.phone)}, ${escape(r.email)}, ${escape(r.website)});\n`;
  }

  const news = await prisma.news.findMany();
  for (const r of news) {
    sql += `INSERT INTO News (id, title, date, status, summary, image, content, category, isArchived, sectorId, createdAt) VALUES (${r.id}, ${escape(r.title)}, ${escape(r.date)}, ${escape(r.status)}, ${escape(r.summary)}, ${escape(r.image)}, ${escape(r.content)}, ${escape(r.category)}, ${r.isArchived ? 1 : 0}, ${escape(r.sectorId)}, ${formatTime(r.createdAt)});\n`;
  }

  const comments = await prisma.comment.findMany();
  for (const r of comments) {
    sql += `INSERT INTO Comment (id, newsId, name, content, createdAt) VALUES (${r.id}, ${r.newsId}, ${escape(r.name)}, ${escape(r.content)}, ${formatTime(r.createdAt)});\n`;
  }

  const newsRatings = await prisma.newsRating.findMany();
  for (const r of newsRatings) {
    sql += `INSERT INTO NewsRating (id, newsId, rating, createdAt) VALUES (${r.id}, ${r.newsId}, ${r.rating}, ${formatTime(r.createdAt)});\n`;
  }

  const content = await prisma.content.findMany();
  for (const r of content) {
    sql += `INSERT INTO Content (id, \`key\`, value, updatedAt) VALUES (${r.id}, ${escape(r.key)}, ${escape(r.value)}, ${formatTime(r.updatedAt)});\n`;
  }

  const contactMessages = await prisma.contactMessage.findMany();
  for (const r of contactMessages) {
    sql += `INSERT INTO ContactMessage (id, name, email, subject, message, createdAt, \`read\`) VALUES (${r.id}, ${escape(r.name)}, ${escape(r.email)}, ${escape(r.subject)}, ${escape(r.message)}, ${formatTime(r.createdAt)}, ${r.read ? 1 : 0});\n`;
  }

  const subscribers = await prisma.subscriber.findMany();
  for (const r of subscribers) {
    sql += `INSERT INTO Subscriber (id, email, active, createdAt) VALUES (${r.id}, ${escape(r.email)}, ${r.active ? 1 : 0}, ${formatTime(r.createdAt)});\n`;
  }

  const feedback = await prisma.feedback.findMany();
  for (const r of feedback) {
    sql += `INSERT INTO Feedback (id, rating, comment, createdAt) VALUES (${r.id}, ${r.rating}, ${escape(r.comment)}, ${formatTime(r.createdAt)});\n`;
  }

  const infoCenters = await prisma.informationCenter.findMany();
  for (const r of infoCenters) {
    sql += `INSERT INTO InformationCenter (id, title, summary, description, category, resources, link, type, createdAt) VALUES (${r.id}, ${escape(r.title)}, ${escape(r.summary)}, ${escape(r.description)}, ${escape(r.category)}, ${escape(r.resources)}, ${escape(r.link)}, ${escape(r.type)}, ${formatTime(r.createdAt)});\n`;
  }

  const impactScenarios = await prisma.impactScenario.findMany();
  for (const r of impactScenarios) {
    sql += `INSERT INTO ImpactScenario (id, title, summary, content, images, createdAt) VALUES (${r.id}, ${escape(r.title)}, ${escape(r.summary)}, ${escape(r.content)}, ${escape(r.images)}, ${formatTime(r.createdAt)});\n`;
  }

  const koboForms = await prisma.koboForm.findMany();
  for (const r of koboForms) {
    sql += `INSERT INTO KoboForm (id, name, description, assetUid, isActive, createdAt, updatedAt) VALUES (${r.id}, ${escape(r.name)}, ${escape(r.description)}, ${escape(r.assetUid)}, ${r.isActive ? 1 : 0}, ${formatTime(r.createdAt)}, ${formatTime(r.updatedAt)});\n`;
  }

  const downloads = await prisma.download.findMany();
  for (const r of downloads) {
    sql += `INSERT INTO Download (id, title, description, fileUrl, category, size, createdAt) VALUES (${r.id}, ${escape(r.title)}, ${escape(r.description)}, ${escape(r.fileUrl)}, ${escape(r.category)}, ${escape(r.size)}, ${formatTime(r.createdAt)});\n`;
  }

  const outputPath = 'database_export.sql';
  fs.writeFileSync(outputPath, sql, 'utf8');
  console.log(`Database export written to ${outputPath}`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
