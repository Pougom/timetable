FROM node:20-bookworm as BUILD_IMAGE

# SET work dir in container
WORKDIR /app

# copy packages files
COPY package.json .
COPY package-lock.json .

# install packages
RUN npm ci --only=production && npm install typescript -g

# TypesScript type definitions
RUN npm i --save-dev @types/react && npm i --save-dev @types/react-dom

# COPY APP (without .dockerignore)
COPY . .

# Build the app
RUN npm run build

#
# Production environment
#
FROM nginx:stable-bookworm
COPY --from=BUILD_IMAGE /app/dist /usr/share/nginx/html

# Copy Nginx configuration file template
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template

# Environment variables
## BACKEND HOST
ENV BACKEND_HOST=BACKEND
ENV BACKEND_PORT=8081

WORKDIR /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
