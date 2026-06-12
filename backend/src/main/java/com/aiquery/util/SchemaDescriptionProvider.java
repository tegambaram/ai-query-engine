package com.aiquery.util;

import org.springframework.stereotype.Component;

/**
 * Provides the database schema description injected into Gemini prompts.
 * Centralised here so schema changes only require one update.
 */
@Component
public class SchemaDescriptionProvider {

    /**
     * Returns a structured schema description for the AI prompt.
     */
    public String getSchemaDescription() {
        return """
                Database: PostgreSQL
                
                Table: customers
                  - id          INTEGER PRIMARY KEY AUTO INCREMENT
                  - name        VARCHAR(100) NOT NULL  -- full name of the customer
                  - email       VARCHAR(150) NOT NULL UNIQUE
                  - city        VARCHAR(100) NOT NULL  -- city where customer is based
                  - created_at  TIMESTAMP NOT NULL     -- when the customer registered
                
                Table: orders
                  - id          INTEGER PRIMARY KEY AUTO INCREMENT
                  - customer_id INTEGER NOT NULL REFERENCES customers(id)
                  - amount      NUMERIC(10,2) NOT NULL -- order value in USD
                  - status      VARCHAR(20) NOT NULL   -- one of: pending, completed, cancelled, refunded
                  - order_date  TIMESTAMP NOT NULL     -- when the order was placed
                
                Relationships:
                  - orders.customer_id → customers.id  (many orders per customer)
                """;
    }
}
