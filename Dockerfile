# Imagen base de Node

FROM node:18



# Carpeta de trabajo

WORKDIR /app



# Copiar package.json y package-lock.json

COPY package*.json ./



# Instalar dependencias

RUN npm install



# Copiar todo el código

COPY . .



# Puerto expuesto

EXPOSE 3000



# Comando para iniciar la app

CMD ["npm", "start"]