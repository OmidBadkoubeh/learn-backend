# Backend & NestJS Curriculum & Lesson Index

Comprehensive repository of lessons, architectural comparisons, code examples, and review exercises for senior frontend developers transitioning to NestJS enterprise backends.

---

## Phase 1: Core Architecture & Request Pipeline

| Topic | Lesson Doc | Status | Key Focus |
| :--- | :--- | :--- | :--- |
| **1.1 Modular Encapsulation & DI** | [1.1 Modular Encapsulation & DI](./1.1-modular-encapsulation-and-di.md) | `[x]` Mastered | `@Module()`, providers/exports, constructor injection, singleton scopes |
| **1.2 Request-Response Lifecycle** | [1.2 Request Lifecycle & Routing](./1.2-request-response-lifecycle-and-routing.md) | `[x]` Mastered | Pipeline execution order, controllers, route decorators, `HttpException` |
| **1.3 DTO Contracts & Validation** | [1.3 DTO Contracts & Validation](./1.3-dto-contracts-and-runtime-validation.md) | `[x]` Mastered | `class-validator`, `class-transformer`, `ValidationPipe`, mass assignment defense |
| **1.4 Error Normalization & Filters** | *1.4 Error Normalization & Filters* | `[ ]` Active | Custom `@Catch()` exception filters, standardized error envelopes |

---

## Phase 2: Relational Persistence & Data Modeling (PostgreSQL + Prisma)

| Topic | Lesson Doc | Status | Key Focus |
| :--- | :--- | :--- | :--- |
| **2.1 Relational Schema & Migrations** | *Upcoming* | `[ ]` Queued | Normalized schemas, UUID keys, FK constraints, Prisma migrations |
| **2.2 Indexing & Query Performance** | *Upcoming* | `[ ]` Queued | B-Tree indexes, FK indexes, query explain plans, cursor pagination |
| **2.3 ACID Transactions & Concurrency** | *Upcoming* | `[ ]` Queued | `prisma.$transaction`, atomic increments, race conditions, locking |

---

## Phase 3: Authentication, Authorization & Security

| Topic | Lesson Doc | Status | Key Focus |
| :--- | :--- | :--- | :--- |
| **3.1 Authentication (JWT & Passport)** | *Upcoming* | `[ ]` Queued | Stateless JWTs, refresh tokens, Passport strategies, AuthGuard |
| **3.2 Authorization & RBAC** | *Upcoming* | `[ ]` Queued | Custom decorators, Reflector, RolesGuard, CASL policies |
| **3.3 Security Hardening** | *Upcoming* | `[ ]` Queued | Helmet, Throttler rate limiting, CORS whitelisting, Argon2 hashing |

---

## Phase 4: Production Resilience & Advanced Patterns

| Topic | Lesson Doc | Status | Key Focus |
| :--- | :--- | :--- | :--- |
| **4.1 Background Jobs & Queues** | *Upcoming* | `[ ]` Queued | BullMQ, Redis producers/consumers, retries, exponential backoff |
| **4.2 Observability & Structured Logging**| *Upcoming* | `[ ]` Queued | Pino/Winston JSON logs, request correlation IDs, audit logging |
| **4.3 Automated Testing Strategy** | *Upcoming* | `[ ]` Queued | Prisma unit mocking, Test.createTestingModule, Supertest E2E |
