# QA Cypress Challenge – Backend & UI Testing

Este repositorio contiene la resolución del challenge técnico para el rol **QA Backend Ssr**, utilizando **Cypress** para la automatización de pruebas de API y UI.

---

##  Tecnologías utilizadas

- Node.js
- Cypress
- JavaScript

---

##  Estructura del proyecto

```text
qa-cypress-challenge
├── cypress
│   ├── e2e
│   │   └── api
│   │       └── echo_api.cy.js
│   ├── fixtures
│   └── support
├── cypress.config.js
├── package.json
└── README.md

### 🔹 Pruebas de UI – Automation Exercise

Archivo:
```text
cypress/e2e/ui/login.cy.js

##  Limitaciones y supuestos

- El test de Login depende de credenciales existentes en el entorno de pruebas, para  el caso exitoso tube que crear el usuario en la url.
- No se implementó limpieza de datos debido a las limitaciones del entorno público.
- Las pruebas se ejecutan contra entornos externos, por lo que la disponibilidad de los servicios puede afectar los resultados.