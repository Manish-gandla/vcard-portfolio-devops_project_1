
# Use Node.js as the base image
FROM node:22-alpine

# Set the working directory
WORKDIR /app

# Copy project files into the container
COPY . .

# Make port 3000 accessible
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
