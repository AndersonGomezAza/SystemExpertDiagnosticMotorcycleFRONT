# 🏍️ Sistema Experto de Diagnóstico de Motos - Frontend

Este proyecto corresponde a la interfaz gráfica del **Sistema Experto de Diagnóstico de Motos**, desarrollado con **Angular +20**.  
El objetivo es permitir a los usuarios interactuar de manera sencilla con el sistema para identificar fallas y obtener soluciones sugeridas.

---

## 🚀 Tecnologías utilizadas
- [Angular 20+](https://angular.dev/) - Framework frontend
- [TypeScript](https://www.typescriptlang.org/) - Lenguaje principal
- [RxJS](https://rxjs.dev/) - Manejo de programación reactiva
- [Bootstrap / Tailwind (opcional)] - Estilos y UI
- [REST API](https://spring.io/projects/spring-boot) - Conexión con el backend

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/sistema-experto-motos-frontend.git
   cd sistema-experto-motos-frontend 
   ```

2. Instalar dependencias:

3. Ejecutar el servidor de desarrollo:


## Estructura principal del proyecto

src/

 ├── app/

 │   ├── components/   # Componentes UI (formularios, tablas, resultados)

 │   ├── services/     # Conexión con el backend (API REST)

 │   ├── models/       # Interfaces y tipos de datos

 │   └── pages/        # Vistas principales

 ├── assets/           # Recursos estáticos

 └── environments/     # Configuración de entornos

## 🌐 Comunicación con el backend

El frontend se comunica con la API REST desarrollada en Spring Boot, la cual maneja el motor de inferencia y la base de datos de fallas, causas y soluciones.

La URL base de la API se configura en:

src/environments/environment.ts

## ✨ Autor

### Proyecto desarrollado por:
### Anderson Rene Gomez Aza
### Ingeniero en sistemas
### Github: https://github.com/AndersonGomezAza
### LinkedIn: https://www.linkedin.com/in/anderson-aza

