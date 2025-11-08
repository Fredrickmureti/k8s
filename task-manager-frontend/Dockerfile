# Step 1: Use an official Node.js image as the base image
FROM node:18-alpine AS build

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy the rest of your app's source code
COPY . .

# Step 6: Build the React app for production
RUN npm run build

# ---- Production stage ----
# Step 7: Use a lightweight web server to serve the built files
FROM nginx:alpine

# Step 8: Copy built files from the previous stage to nginx’s default public directory
COPY --from=build /app/dist /usr/share/nginx/html

# Step 9: Expose port 80 for the container
EXPOSE 80

# Step 10: Start Nginx automatically when the container runs
CMD ["nginx", "-g", "daemon off;"]
