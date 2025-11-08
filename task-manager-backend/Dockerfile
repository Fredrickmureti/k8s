# Base Image
FROM node:18-alpine

# Set Working Directory
WORKDIR /app

#Copy package files and install
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose backend port
EXPOSE 5000

# Start the application
CMD [ "node", "server.js" ]