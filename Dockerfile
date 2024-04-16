FROM node:lts-slim

# SET work dir in container
WORKDIR /app
# copy packages files
COPY package.json .
COPY package-lock.json .
# install packages
RUN npm ci --only=production
# COPY APP (without .dockerignore)
COPY . .

# RUN the App
EXPOSE 8081
CMD ["node", "index.js"]
