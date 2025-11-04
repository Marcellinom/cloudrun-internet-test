# Use Node 18 LTS
FROM node:latest


# Create app dir
WORKDIR /usr/src/app


# Install deps
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production


# Copy app
COPY . .


# Cloud Run uses PORT env; default 8080
ENV PORT 8080
EXPOSE 8080


# Run the app
CMD [ "node", "index.js" ]