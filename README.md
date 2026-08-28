# Proyecto Final - Teslo Shop

Proyecto web de una tienda de ropa desarrollado como proyecto final de la materia de desarrollo web.

El sistema está compuesto por un frontend desarrollado con Angular, una API REST desarrollada con NestJS y una base de datos MariaDB ejecutada mediante Docker.

La aplicación permite consultar productos, filtrarlos por género, visualizar sus detalles, registrarse e iniciar sesión, utilizar un carrito de compras y generar pedidos. También cuenta con autenticación JWT, roles de usuario y protección de rutas.

---

## Tecnologías utilizadas

### Frontend

- Angular 21
- TypeScript
- Standalone Components
- Angular Signals
- Reactive Forms
- HttpClient
- Functional Guards
- HTTP Interceptors
- TailwindCSS
- DaisyUI

### Backend

- NestJS 11
- TypeScript
- TypeORM
- MariaDB
- class-validator
- class-transformer
- Passport
- JWT
- bcrypt

### Base de datos

- MariaDB 11
- Docker Desktop

---

## Requisitos previos

Para ejecutar el proyecto se necesita tener instalado:

- Node.js
- npm
- Docker Desktop
- Git

Se pueden comprobar las instalaciones con los siguientes comandos:

```bash
node --version
npm --version
docker --version
git --version
```

---

## Configuración de MariaDB con Docker

La base de datos MariaDB se ejecuta mediante Docker.

Primero se debe abrir Docker Desktop y esperar a que el servicio esté funcionando.

Para crear el contenedor de MariaDB por primera vez, ejecutar en PowerShell:

```powershell
docker run --name proyecto-mariadb -e MARIADB_ROOT_PASSWORD=root1234 -e MARIADB_DATABASE=proyecto_final -e MARIADB_USER=proyecto_user -e MARIADB_PASSWORD=proyecto1234 -p 3306:3306 -v proyecto_mariadb_data:/var/lib/mysql -d mariadb:11
```

Para comprobar que el contenedor está ejecutándose:

```powershell
docker ps
```

Si el contenedor ya fue creado anteriormente y solamente se encuentra detenido, se puede iniciar con:

```powershell
docker start proyecto-mariadb
```

Para detenerlo:

```powershell
docker stop proyecto-mariadb
```

La configuración utilizada para desarrollo es:

- Host: localhost
- Puerto: 3306
- Base de datos: proyecto_final
- Usuario: proyecto_user

---

## Variables de entorno

Dentro de la carpeta `Backend` debe existir un archivo `.env`.

El repositorio incluye un archivo `.env.template` que sirve como referencia para conocer las variables necesarias.

Ejemplo:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=proyecto_final
DB_USERNAME=proyecto_user
DB_PASSWORD=tu_password

JWT_SECRET=tu_clave_jwt
```

El archivo `.env` real no debe subirse al repositorio debido a que contiene información privada.

---

## Instalación y ejecución del Backend

Entrar a la carpeta:

```text
Backend
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar NestJS en modo desarrollo:

```bash
npm run start:dev
```

El backend estará disponible en:

```text
http://localhost:3000
```

Si la conexión con MariaDB es correcta, NestJS iniciará y TypeORM utilizará la base de datos configurada mediante las variables de entorno.

---

## Seed de la base de datos

El proyecto incluye un SeedModule para realizar el llenado inicial de la base de datos.

Con el backend funcionando, ejecutar desde el navegador:

```text
http://localhost:3000/seed
```

La respuesta esperada es:

```json
{
  "message": "Seed ejecutado correctamente"
}
```

Después del seed, los productos pueden consultarse en:

```text
http://localhost:3000/products
```

---

## Instalación y ejecución del Frontend

Entrar a la carpeta:

```text
ProyectoFinalFront
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar Angular:

```bash
npm start
```

También puede utilizarse:

```bash
ng serve
```

El frontend estará disponible normalmente en:

```text
http://localhost:4200
```

---

## Compilación del Frontend

Para comprobar que el proyecto Angular compila correctamente:

```bash
npm run build
```

---

## Pruebas del Frontend

Para ejecutar las pruebas:

```bash
npm test -- --watch=false
```

---

## Funcionalidades principales

### Autenticación

El sistema cuenta con:

- Registro de usuarios.
- Inicio de sesión.
- Autenticación mediante JWT.
- Contraseñas protegidas mediante bcrypt.
- Persistencia de sesión.
- Roles de usuario `admin` y `user`.
- Protección de rutas.
- Interceptor para adjuntar el token JWT a las peticiones.

### Productos

El catálogo permite:

- Consultar productos.
- Utilizar paginación.
- Filtrar productos por género.
- Consultar el detalle de un producto.
- Visualizar precio, descripción, etiquetas y stock.
- Seleccionar talla.
- Seleccionar cantidad.
- Agregar productos al carrito.

### Carrito de compras

El carrito permite:

- Agregar productos.
- Seleccionar diferentes tallas.
- Modificar cantidades.
- Eliminar productos.
- Evitar duplicados de producto y talla.
- Mantener el estado mediante Signals.
- Persistir información mediante localStorage.
- Calcular el total de la compra.

### Pedidos

El sistema permite crear órdenes utilizando los productos del carrito.

Las órdenes se almacenan en MariaDB y se relacionan con:

- Usuario.
- Productos.
- Cantidad.
- Precio.
- Estado de la orden.

### Administración

Existe una ruta administrativa:

```text
/admin
```

Esta ruta está protegida mediante un guard funcional.

Solamente los usuarios autenticados que tengan el rol `admin` pueden acceder a ella.

Un usuario sin sesión es enviado al login y un usuario sin permisos administrativos no puede acceder al panel.

---

## Características de Angular implementadas

El frontend utiliza características modernas de Angular solicitadas para el proyecto:

- Standalone Components.
- `signal()`.
- `computed()`.
- `effect()`.
- `@if`.
- `@else`.
- `@for` con `track`.
- `@empty`.
- `@switch`.
- `@defer`.
- `@placeholder`.
- Carga diferida mediante `on viewport`.
- Functional Guards mediante `CanActivateFn`.
- Guard basado en rol.
- HttpClient.
- HTTP Interceptor para JWT.
- Reactive Forms.
- Manejo de estados de carga y error mediante Signals.

---

## Características de NestJS implementadas

El backend incluye:

- AuthModule.
- CommonModule.
- ProductsModule.
- CategoriesModule.
- OrdersModule.
- SeedModule.
- Controllers.
- Services.
- Entities.
- DTOs.
- Repository Pattern con TypeORM.
- `@InjectRepository`.
- DTOs validados mediante class-validator.
- ValidationPipe global.
- Paginación mediante `limit` y `offset`.
- JWT mediante Passport.
- Contraseñas hasheadas con bcrypt.
- Roles `admin` y `user`.
- Guards.
- Decoradores personalizados para protección de rutas.
- Manejo centralizado de excepciones.
- Seed para poblar la base de datos.

---

## Base de datos

El proyecto utiliza MariaDB mediante TypeORM.

Las principales tablas son:

- `users`
- `products`
- `categories`
- `orders`
- `order_items`

MariaDB se ejecuta dentro de un contenedor Docker y expone el puerto `3306`.

---

## Estructura general del proyecto

```text
ProyectoFinalPaginasWeb/
│
├── Backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── common/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── orders/
│   │   └── seed/
│   │
│   ├── .env.template
│   └── package.json
│
├── ProyectoFinalFront/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## Ejecución completa del proyecto

Para ejecutar todo el sistema:

1. Abrir Docker Desktop.

2. Iniciar MariaDB:

```powershell
docker start proyecto-mariadb
```

3. Entrar a la carpeta `Backend` y ejecutar:

```bash
npm install
npm run start:dev
```

4. Entrar a la carpeta `ProyectoFinalFront` y ejecutar:

```bash
npm install
npm start
```

5. Abrir el frontend:

```text
http://localhost:4200
```

El flujo de comunicación del proyecto es:

```text
Angular 21
    ↓
HttpClient + JWT Interceptor
    ↓
NestJS 11
    ↓
TypeORM
    ↓
MariaDB
    ↓
Docker
```

---

## Seguridad

Las contraseñas de los usuarios no se almacenan en texto plano, sino que son procesadas mediante bcrypt.

La autenticación utiliza tokens JWT y las rutas protegidas utilizan guards y roles.

Las credenciales y secretos de desarrollo se almacenan mediante variables de entorno y el archivo `.env` está excluido del repositorio mediante `.gitignore`.

---

## Autor

Proyecto académico desarrollado por Martin Isaías Pérez Zárate.
