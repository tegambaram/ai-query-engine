package com.aiquery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * AI Query Engine - Main Application Entry Point.
 * Converts natural language questions into SQL queries using Google Gemini API.
 */
@SpringBootApplication
public class AiQueryEngineApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiQueryEngineApplication.class, args);
    }
}
