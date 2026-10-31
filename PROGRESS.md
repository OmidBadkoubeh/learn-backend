# Backend & NestJS Learning Progress

**Engineer:** Senior Frontend Engineer (React / Next.js / TypeScript)  
**Target:** Production-Grade NestJS & Backend Systems Architecture  
**Started:** 2026-10-25  
**Last Updated:** 2026-10-29  

---

## Current Status & Quick Resume
- **Active Phase:** Phase 1: Core Architecture & Request Pipeline
- **Active Topic:** 1.4 Error Normalization & Domain Exceptions
- **Current Project / Drill:** Custom Exception Filters and Global Error Normalization
- **Next Up:** Build an enterprise Exception Filter to normalize error response envelopes and handle unhandled runtime errors

---

## Curriculum & Mastery Matrix

> Status Legend:
> - `[ ]` Not Started
> - `[-]` In Progress
> - `[x]` Mastered (Concepts applied in production-grade code, verified via review)

### Phase 1: Core Architecture & Request Pipeline
*Bridging component trees & hooks to singleton containers & pipeline execution.*

- [x] **1.1 Modular Encapsulation & Dependency Injection** — [Lesson Doc](docs/lessons/1.1-modular-encapsulation-and-di.md)
  - *Frontend Analogy:* React Context / Zustand vs NestJS singleton IoC container.
  - *Key Concepts:* `@Module()`, `providers`, `exports`, `imports`, constructor DI (`private readonly`), provider scopes (Singleton vs Request).
- [x] **1.2 Request-Response Lifecycle & Pipeline** — [Lesson Doc](docs/lessons/1.2-request-response-lifecycle-and-routing.md)
  - *Frontend Analogy:* Route handlers / Middleware vs Stage-based execution.
  - *Key Concepts:* Middleware ➔ Guards ➔ Interceptors (Pre) ➔ Pipes ➔ Controller/Service ➔ Interceptors (Post) ➔ Exception Filters.
- [x] **1.3 DTO Contracts & Runtime Validation** — [Lesson Doc](docs/lessons/1.3-dto-contracts-and-runtime-validation.md)
  - *Frontend Analogy:* Zod form schemas vs `class-validator` + `class-transformer`.
  - *Key Concepts:* Dedicated request/response DTOs, `@Type()` transforms, `ValidationPipe({ whitelist, forbidNonWhitelisted, transform })`.
- [ ] **1.4 Error Normalization & Domain Exceptions**
  - *Frontend Analogy:* Error Boundaries vs Global `@Catch()` Exception Filters.
  - *Key Concepts:* Built-in `HttpException` hierarchy, custom domain exceptions, standardized error response envelopes.

---

### Phase 2: Relational Persistence & Data Modeling (PostgreSQL + Prisma)
*Bridging optimistic client state to ACID guarantees and connection pooling.*

- [ ] **2.1 Relational Schema Design & Migrations**
  - *Frontend Analogy:* Normalized state shapes vs Normalized tables with constraints.
  - *Key Concepts:* Primary keys (UUID / BigInt), foreign keys with `onDelete`, 1:1, 1:N, M:N relations, Prisma migrations.
- [ ] **2.2 Indexing & Query Performance**
  - *Frontend Analogy:* Memoization / selector optimization vs B-Tree database indexes.
  - *Key Concepts:* Single vs compound indexes, foreign key indexing, query execution plans, pagination (cursor vs offset).
- [ ] **2.3 ACID Transactions & Concurrency Control**
  - *Frontend Analogy:* Sequential `await` in server actions vs Database transaction blocks.
  - *Key Concepts:* `prisma.$transaction(async (tx) => ...)`, atomic mutations (`increment`/`decrement`), race conditions, read-then-write traps.

---

### Phase 3: Authentication, Authorization & Security
*Bridging cookie sessions / client auth state to stateless tokens and guard enforcement.*

- [ ] **3.1 Authentication (JWT & Passport)**
  - *Frontend Analogy:* NextAuth / client session context vs Stateless JWT issuance & validation.
  - *Key Concepts:* Access tokens vs Refresh tokens, `@UseGuards(AuthGuard('jwt'))`, Passport strategies, payload signing & verification.
- [ ] **3.2 Authorization & Role-Based Access Control (RBAC)**
  - *Frontend Analogy:* Conditional UI rendering vs Route & resource level authorization guards.
  - *Key Concepts:* Custom decorators (`@Roles()`), `Reflector`, custom `RolesGuard`, attribute-based access control (ABAC/CASL).
- [ ] **3.3 Security Best Practices**
  - *Key Concepts:* Helmet, rate limiting (`@nestjs/throttler`), CORS whitelisting, password hashing (Argon2/bcrypt), environment variable validation (`@nestjs/config` with Joi/Zod).

---

### Phase 4: Production Resilience & Advanced Patterns
*Bridging client-side async states to robust backend operations.*

- [ ] **4.1 Asynchronous Background Jobs & Queues**
  - *Frontend Analogy:* Background web workers / optimistic UI vs BullMQ + Redis job queues.
  - *Key Concepts:* Producers, consumers, job retry strategies, exponential backoff, dead-letter queues.
- [ ] **4.2 Observability & Structured Logging**
  - *Frontend Analogy:* `console.log` / client Sentry vs Pino/Winston structured JSON logs and correlation IDs.
  - *Key Concepts:* Request tracing middleware (`x-request-id`), NestJS `LoggerService`, audit logging interceptors.
- [ ] **4.3 Automated Testing Strategy**
  - *Frontend Analogy:* Vitest / React Testing Library vs Unit testing services + E2E Supertest on NestJS app.
  - *Key Concepts:* Mocking Prisma client in unit tests, `Test.createTestingModule`, in-memory/test DB E2E test suite.

---

## Session History & Learning Log

### [2026-10-25] - System Initialized
- **Focus:** Backend mentor system & progress tracking initialization.
- **Frontend Analogy Mastered:** Mental model established for bridging React/Next.js paradigms to NestJS enterprise patterns.
- **Code Delivered / Reviewed:** PROGRESS.md curriculum ledger established.
- **Next Session Objective:** Begin Phase 1.1: Modular Encapsulation & Dependency Injection (Core NestJS IoC vs React Context).

### [2026-10-27] - Phase 1.1: Modular Encapsulation & DI Mastered
- **Focus:** Cross-module encapsulation, Inversion of Control (IoC), and provider substitution in unit tests.
- **Frontend Analogy Mastered:** React Context / Zustand vs. NestJS Singleton IoC container. Realized interfaces erase at runtime while Nest relies on class tokens and reflect-metadata.
- **Code Delivered / Reviewed:** `UsersModule` (exported `UsersService`), `OrdersModule` (imported `UsersModule`), `OrdersService` constructor injection, and Vitest DI unit testing.
- **Key Realizations / Gotchas:** Unexported providers cause bootstrap-time DI container failure. Raw `Error` triggers 500s instead of semantic HTTP exceptions (`NotFoundException`). DTOs need classes for runtime reflection.
- **Next Session Objective:** Phase 1.2 & 1.3: Add `OrdersController`, convert DTOs to classes, and handle HTTP Exception filters.

### [2026-10-28] - Phase 1.2 & 1.3: Controllers & Runtime Validation Mastered
- **Focus:** `OrdersController`, DTO class conversion, `class-validator` decorators, and global `ValidationPipe`.
- **Frontend Analogy Mastered:** Zod object schema validation vs Decorator-driven class validation with automated pipeline short-circuiting.
- **Code Delivered / Reviewed:** `OrdersController` (`POST /orders`), `CreateOrderDto` with `@IsString`, `@IsNotEmpty`, `@IsNumber`, `@IsPositive`, and `ValidationPipe` with `{ whitelist: true, forbidNonWhitelisted: true, transform: true }`.
- **Key Realizations / Gotchas:** `app.useGlobalPipes()` in `main.ts` does not auto-bind in E2E tests without `APP_PIPE` or manual fixture config. `forbidNonWhitelisted: true` is essential to prevent Mass Assignment vulnerabilities.
- **Next Session Objective:** Phase 1.4: Error Normalization & Domain Exception Filters (`@Catch()`).
