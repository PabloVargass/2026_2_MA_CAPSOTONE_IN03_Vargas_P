# Resultados de la suite de pruebas del backend — 1 de diciembre de 2026

## Versión evaluada

- Repositorio de desarrollo, rama `develop`, commit `00c3aeb` («Une la recarga simulada de saldo en la billetera», 29-11-2026).
- Es el mismo código publicado en esta entrega en `ServiciosYa/backend` (commit de entrega `ef206be`); se comparó carpeta por carpeta y el contenido de `src/` y `package.json` coincide.

## Entorno de ejecución

| Elemento | Valor |
|---|---|
| Fecha y hora | 1 de diciembre de 2026, 21:41 (hora de Chile) |
| Equipo | Notebook del desarrollador, Windows 11 |
| Node.js | 22.19.0 |
| Jest | 30.4.2 |
| NestJS | 11.1.28 |
| Prisma | 7.9.1 |
| TypeScript | 5.9.3 |
| Comando | `npx jest --ci` dentro de `backend/` |

Las pruebas son unitarias y de servicios/controladores con dependencias simuladas (mocks): no se conectan a la base de datos ni envían correos. La prueba de ciclo completo contra la API y la base de desarrollo está documentada aparte en `FULL_CYCLE_TESTS.md`.

## Resultado

**33 de 33 archivos de prueba aprobados · 204 de 204 pruebas aprobadas · 0 fallidas** (tiempo aproximado: 11–15 s).

| Archivo de prueba | Pruebas | Estado |
|---|---:|---|
| src/admin/admin-security.spec.ts | 32 | Aprobado |
| src/jobs/dto/publication-duration.spec.ts | 16 | Aprobado |
| src/admin/admin-rules.spec.ts | 15 | Aprobado |
| src/identity/identity.service.spec.ts | 14 | Aprobado |
| src/preferencias/preferencias.spec.ts | 13 | Aprobado |
| src/pagos/pagos.service.spec.ts | 11 | Aprobado |
| src/jobs/confirmacion-inicio-termino.spec.ts | 10 | Aprobado |
| src/jobs/job-management.spec.ts | 9 | Aprobado |
| src/postulaciones/postulaciones.service.spec.ts | 8 | Aprobado |
| src/jobs/job-evidence.spec.ts | 7 | Aprobado |
| src/jobs/jobs.service.spec.ts | 6 | Aprobado |
| src/admin/admin-identity.spec.ts | 6 | Aprobado |
| src/identity/identity-request.spec.ts | 6 | Aprobado |
| src/jobs/service-offers.service.spec.ts | 6 | Aprobado |
| src/security.spec.ts | 5 | Aprobado |
| src/auth/cuenta-desactivada.spec.ts | 5 | Aprobado |
| src/users/profile-photo.spec.ts | 4 | Aprobado |
| src/jobs/dto/publication-validation.spec.ts | 4 | Aprobado |
| src/admin/admin-moderation.spec.ts | 4 | Aprobado |
| src/auth/password-reset.spec.ts | 3 | Aprobado |
| src/jobs/evidence-upload.spec.ts | 3 | Aprobado |
| src/identity/identity-upload.spec.ts | 3 | Aprobado |
| src/auth/mail-transport.spec.ts | 3 | Aprobado |
| src/users/users.service.spec.ts | 2 | Aprobado |
| src/jobs/jobs.controller.spec.ts | 1 | Aprobado |
| src/auth/auth.controller.spec.ts | 1 | Aprobado |
| src/auth/auth.service.spec.ts | 1 | Aprobado |
| src/resenas/resenas.controller.spec.ts | 1 | Aprobado |
| src/resenas/resenas.service.spec.ts | 1 | Aprobado |
| src/postulaciones/postulaciones.controller.spec.ts | 1 | Aprobado |
| src/conversaciones/conversaciones.controller.spec.ts | 1 | Aprobado |
| src/conversaciones/conversaciones.service.spec.ts | 1 | Aprobado |
| src/app.controller.spec.ts | 1 | Aprobado |
| **Total** | **204** | **33 archivos aprobados** |

## Cómo repetirla

```
cd ServiciosYa/backend
npm ci
npx jest --ci
```

## Límites

- No reemplaza pruebas en producción ni en un teléfono físico (pendientes, ver punto 18.2 del Informe Final).
- El Informe Final cita la ejecución del 26-11-2026 (204/204); esta ejecución la repite sobre la versión final entregada (`00c3aeb`) con el mismo resultado.
