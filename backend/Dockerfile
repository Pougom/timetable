#
# Build environment
#
FROM node:20.14-bookworm-slim AS BUILD_IMAGE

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
FROM node:20.14-bookworm-slim AS PRODUCTION_IMAGE

# SET work dir in container
WORKDIR /app

# copy packages files
COPY package.json .
COPY package-lock.json .

# install packages
RUN npm ci --only=production

# COPY Transpiled APP
COPY --from=BUILD_IMAGE /app/dist /app

# Environment Variables
ENV RATE_LIMIT_MAX=1000
## SMTP Server (for Reset Password)
ENV SMTP_HOST=smtp.gmail.de
ENV SMTP_MAIL=mail@domain.de
ENV SMTP_PORT=587
ENV SMTP_USER=user
ENV SMTP_PASS=password
## App-DB
ENV DB_APP_HOST=app_db
ENV DB_APP_PORT=5432
ENV DB_APP_NAME=postgres
ENV DB_APP_USER=postgres
ENV DB_APP_PASS=changeme
## Splan-DB
ENV DB_SPLAN_HOST=splan_db
ENV DB_SPLAN_PORT=5432
ENV DB_SPLAN_NAME=splan
ENV DB_SPLAN_USER=sa
ENV DB_SPLAN_PASS=changeme

# RUN the App
EXPOSE 8081
CMD ["node", "server.js"]
