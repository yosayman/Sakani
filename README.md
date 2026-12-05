# Sakani Backend

A robust backend service for rental and property management, engineered with a focus on maintainability, testability, and strict separation of concerns.

## Architecture

**Sakani Backend** is built using a **Modular Hexagonal Architecture (Ports and Adapters)**, organized around **DDD Bounded Contexts** (`Identity` and `Property Management`). Following **Clean Architecture** principles (**Dependency Rule**), the core `Domain` and `Use Cases` remain completely decoupled from `Spring Boot`, `JPA`, and external infrastructure.

### Core Architectural Principles
* **Modular Bounded Contexts:** Features are isolated into self-contained modules (`identity` and `propertymanagement`) with loose coupling (e.g., referencing `ownerId` as a primitive identifier across boundaries).
* **Domain-Centric Design:** Pure Java domain models (`Property`, `User`) encapsulate business invariants and state transitions without framework or persistence annotations.
* **Ports & Adapters (Dependency Inversion):**
  * **Inbound Ports (`application/port/in`):** Define the application's use cases (`RegisterUseCase`, `LoginUseCase`, `PropertyUseCase`).
  * **Outbound Ports (`application/port/out`):** Define contracts for persistence, password encoding, and token generation (`UserRepositoryPort`, `PropertyRepositoryPort`, `PasswordEncoderPort`, `TokenProviderPort`).
  * **Adapters (`infrastructure`):** Implement ports for REST controllers, Spring Data JPA entities/mappers, BCrypt hashing, and JWT security.

## Project Structure

```text
src/main/java/com/sakani/
├── core/                         # Shared domain exceptions & cross-cutting concerns
├── identity/                     # Authentication & user management bounded context
│   ├── domain/                   # Pure domain models (User, Role)
│   ├── application/              # Use cases, DTOs, Inbound & Outbound ports
│   └── infrastructure/           # REST controllers, JPA persistence, JWT & Security adapters
├── propertymanagement/           # Property lifecycle & listing bounded context
│   ├── domain/                   # Rich domain models & business rules (Property, PropertyStatus)
│   ├── application/              # Use cases, Commands/Responses, Inbound & Outbound ports
│   └── infrastructure/           # REST controllers & JPA persistence adapters
└── SakaniBackendApplication.java # Application entry point
```

## Tech Stack

* **Language & Framework:** Java, Spring Boot, Spring Security
* **Persistence:** Spring Data JPA, PostgreSQL
* **Authentication & Security:** JWT (`jjwt`), BCrypt
* **Validation & Boilerplate:** Jakarta Bean Validation, Lombok
* **Build & Testing:** Maven, JUnit 5, AssertJ

## API Overview

| Module | Base Endpoint | Description |
| :--- | :--- | :--- |
| **Identity** | `/api/v1/auth` | User registration, authentication, and JWT token issuance |
| **Property Management** | `/api/v1/properties` | Property creation, detail updates, status transitions, and retrieval |

## Getting Started

### Prerequisites
* Java 17+ (or Java 21)
* Maven 3.8+
* PostgreSQL

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yosayman/Sakani.git](https://github.com/yosayman/Sakani.git)
   cd Sakani
   ```

2. **Configure environment variables / `application.yml`:**
   Update your database credentials and JWT secret key in `src/main/resources/application.yml` (or `application.properties`).

3. **Run unit and integration tests:**
   ```bash
   mvn test
   ```

4. **Start the application:**
   ```bash
   mvn spring-boot:run
   ```