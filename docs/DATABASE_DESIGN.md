
# Database Design

## 1. Database Choice
Why Postgress?
Transactions: payment, subscription and credit changes succeed or fail together.
Relationships and constraints: foreign keys, UNIQUE and CHECK stop invalid data.
Concurrency: row locking keeps simultaneous requests from spending the same credits.
Flexibility: JSONB can store raw webhook payloads and other variable data.

## 2. Tables and Responsibilities
List all 15 tables and explain their responsibilities.

## 3. Relationships
Write the relationships between tables.

Example:
- One user can have many conversations.
- One conversation can have many messages.

## 4. Primary Keys
What will be the primary key of each table?

## 5. Foreign Keys
Which tables reference other tables?

## 6. Constraints
What data should never be duplicated or invalid?

## 7. Indexing
Which columns will need indexes and why?

## 8. Open Questions
What decisions are still unclear?
