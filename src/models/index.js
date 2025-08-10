import fs from 'fs';
import path from 'path';
import { DataTypes, Sequelize } from 'sequelize';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

// Initialize Sequelize instance (adjust config as needed)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});

// Helper to get directory name of current file in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Recursively load all `.js` model files in this directory except index.js
function recursiveLoading(dir) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });

  for (const dirent of list) {
    const fullPath = path.resolve(dir, dirent.name);
    if (dirent.isDirectory()) {
      results = results.concat(recursiveLoading(fullPath));
    } else if (dirent.isFile() && dirent.name.endsWith('.js') && dirent.name !== 'index.js') {
      results.push(fullPath);
    }
  }
  return results;
}

const db = {};

async function loadModels() {
  const modelFiles = recursiveLoading(__dirname);

  for (const filePath of modelFiles) {
    // Dynamic import of model file using file URL (for ESM)
    const modelModule = await import(pathToFileURL(filePath).href);

    // Your models should export a default function that takes (sequelize, DataTypes) and returns model
    if (modelModule.default && typeof modelModule.default === 'function') {
      const model = modelModule.default(sequelize, DataTypes);
      db[model.name] = model;
    }
  }

  // Run associations if defined
  for (const modelName of Object.keys(db)) {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
  }

  db.sequelize = sequelize;
  db.Sequelize = Sequelize;

  return db;
}

// Helper to convert path to file URL (since `pathToFileURL` is not imported yet)
function pathToFileURL(filepath) {
  let pathName = path.resolve(filepath).replace(/\\/g, '/');
  if (!pathName.startsWith('/')) {
    pathName = '/' + pathName;
  }
  return new URL('file://' + pathName);
}

export default loadModels();
