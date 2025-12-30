# Build Stage for Frontend
FROM node:18-alpine as frontend-build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Setup Backend and Final Image
FROM node:18-alpine
WORKDIR /app

# Copy backend dependencies and code
COPY server/package*.json ./server/
WORKDIR /app/server
RUN npm install --production

# Copy backend source code
COPY server/ ./

# Copy built frontend assets from previous stage to root dist folder
# The server is configured to look for ../dist
COPY --from=frontend-build /app/dist ../dist

# Create directory for SQLite database
RUN mkdir -p /app/server/prisma
COPY server/prisma/schema.prisma ./prisma/

# Generate Prisma Client
RUN npx prisma generate

# Expose port
EXPOSE 5000

# Environment variables should be passed at runtime
ENV PORT=5000
ENV NODE_ENV=production

# Start command
# We use a script to ensure migrations happen (if using a persistent volume with SQLite)
CMD ["sh", "-c", "npx prisma migrate deploy && node index.js"]
