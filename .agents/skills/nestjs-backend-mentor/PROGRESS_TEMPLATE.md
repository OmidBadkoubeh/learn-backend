# Backend & NestJS Learning Progress

**Engineer:** Senior Frontend Engineer (React / Next.js / TypeScript)  
**Target:** Production-Grade NestJS & Backend Systems Architecture  
**Started:** <!-- YYYY-MM-DD -->  
**Last Updated:** <!-- YYYY-MM-DD -->

---

## Current Status & Quick Resume
- **Active Phase:** Phase 1: NestJS Core Architecture & Request Lifecycle
- **Active Topic:** Module encapsulation & Dependency Injection
- **Current Project / Drill:** None (Ready to initialize)
- **Next Up:** Deep-dive into NestJS DI vs React Context, build first encapsulated module

---

## Curriculum & Mastery Matrix

> Status Legend:
> - `[ ]` Not Started
> - `[-]` In Progress
> - `[x]` Mastered (Concepts applied in production-grade code, verified via review)

### Phase 1: Core Architecture & Request Pipeline
*Bridging component trees & hooks to singleton containers & pipeline execution.*

- [ ] **1.1 Modular Encapsulation & Dependency Injection**
  - *Frontend Analogy:* React Context / Zustand vs NestJS singleton IoC container.
  - *Key Concepts:* `@Module()`, `providers`, `exports`, `imports`, constructor DI (`private readonly`), provider scopes (Singleton vs Request).
- [ ] **1.2 Request-Response Lifecycle & Pipeline**
  - *Frontend Analogy:* Route handlers / Middleware vs Stage-based execution.
  - *Key Concepts:* Middleware ➔ Guards ➔ Interceptors (Pre) ➔ Pipes ➔ Controller/Service ➔ Interceptors (Post) ➔ Exception Filters.
- [ ] **1.3 DTO Contracts & Runtime Validation**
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

<!-- Append new sessions at the bottom with date, focus, and key takeaways -->

### Template for New Sessions
```markdown
### [YYYY-MM-DD] - <Phase/Topic Name>
- **Focus:** What concept or feature was built/explored.
- **Frontend Analogy Mastered:** (e.g., Zustand store -> NestJS singleton service).
- **Code Delivered / Reviewed:** Modules, DTOs, or services created.
- **Key Realizations / Gotchas:** Backend constraints discovered (e.g., Prisma transaction isolation).
- **Next Session Objective:** Concrete next step to pick up immediately.
```
