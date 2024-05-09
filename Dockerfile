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

# Environment Variables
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
CMD ["node", "index.js"]
