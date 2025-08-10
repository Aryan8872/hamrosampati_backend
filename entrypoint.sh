#!/bin/bash

echo "Running migrations..."

# npx sequelize-cli db:drop --config src/config/config.json

# npx sequelize-cli db:create --config src/config/config.json

npx sequelize-cli db:migrate --config src/config/config.json --migrations-path src/migrations



echo "Starting the app with PM2..."
pm2-runtime ecosystem.config.cjs --env production
