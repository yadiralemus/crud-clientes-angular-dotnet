# CRUD de Clientes: Angular + .NET + SQL Server

Aplicación web full stack para administrar clientes (crear, listar, editar y eliminar), con frontend en Angular, API REST en C# / .NET y base de datos SQL Server.

## Tecnologías

- **Frontend:** Angular, TypeScript, HTML y CSS (diseño responsivo)
- **Backend:** C#, ASP.NET Core Web API (.NET 10), Entity Framework Core
- **Base de datos:** SQL Server 2025
- **Control de versiones:** Git y GitHub

## Arquitectura

```
Angular (puerto 4200)  →  API .NET (puerto 5085)  →  SQL Server (MiBD)
```

## Estructura del repositorio

```
├── MiApi/       # API REST en C# (.NET)
│   └── MiApi/   # Proyecto (Controllers, Data, Models)
└── mi-app/      # Frontend en Angular
```

## Requisitos

- Node.js (LTS) y Angular CLI
- .NET SDK 10
- SQL Server (Developer o Express) y SSMS

## Cómo ejecutarlo

### 1. Base de datos

Ejecuta este script en SSMS:

```sql
CREATE DATABASE MiBD;
GO
USE MiBD;
GO
CREATE TABLE Clientes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL,
    Telefono NVARCHAR(20) NULL
);
GO
```

La cadena de conexión está en `MiApi/MiApi/appsettings.json` y usa Autenticación de Windows contra `localhost`. Ajústala si tu instancia es distinta.

### 2. API

```bash
cd MiApi/MiApi
dotnet run
```

La API queda en `http://localhost:5085`. También puedes abrir la solución `MiApi/MiApi.slnx` en Visual Studio y ejecutarla con el perfil **http**.

### 3. Angular

```bash
cd mi-app
npm install
ng serve
```

Abre `http://localhost:4200`.

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/clientes` | Lista todos los clientes |
| GET | `/api/clientes/{id}` | Obtiene un cliente |
| POST | `/api/clientes` | Crea un cliente |
| PUT | `/api/clientes/{id}` | Actualiza un cliente |
| DELETE | `/api/clientes/{id}` | Elimina un cliente |

## Próximas mejoras

- Procedimientos almacenados en SQL Server
- Validaciones y manejo de errores en la API
- Autenticación con JWT
- Pipeline de CI/CD con GitHub Actions
- Pruebas unitarias

## Autora

Yadira Rodríguez Lemus