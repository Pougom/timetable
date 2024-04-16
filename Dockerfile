FROM node:19.2 as BUILD_IMAGE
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

# production environment
FROM nginx:stable-alpine
COPY --from=BUILD_IMAGE /app/dist /usr/share/nginx/html

WORKDIR /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]