package com.aiquery.service;

import com.aiquery.exception.GeminiServiceException;
import com.aiquery.util.SchemaDescriptionProvider;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.util.Map;

/**
 * Service responsible for all interactions with the Google Gemini API.
 * Handles both SQL generation from natural language and SQL explanation.
 */
@Service
@Slf4j
public class GeminiService {

    private final WebClient webClient;
    private final SchemaDescriptionProvider schemaProvider;
    private final ObjectMapper objectMapper;
    private final String geminiApiKey;

    public GeminiService(
            WebClient.Builder webClientBuilder,
            SchemaDescriptionProvider schemaProvider,
            ObjectMapper objectMapper,
            @Value("${gemini.api.key}") String geminiApiKey,
            @Value("${gemini.api.url}") String geminiApiUrl) {
        this.webClient = webClientBuilder.baseUrl(geminiApiUrl).build();
        this.schemaProvider = schemaProvider;
        this.objectMapper = objectMapper;
        this.geminiApiKey = geminiApiKey;
    }

    /**
     * Converts a natural language question into a PostgreSQL SELECT query.
     *
     * @param question the user's natural language question
     * @return the generated SQL string (no markdown, no explanation)
     */
    public String generateSql(String question) {
        log.info("Generating SQL for question: {}", question);

        String prompt = buildSqlGenerationPrompt(question);
        String response = callGemini(prompt);
        String sql = cleanSqlResponse(response);

        log.info("Generated SQL: {}", sql);
        return sql;
    }

    /**
     * Generates a business-readable explanation for a given SQL query.
     *
     * @param sql the SQL query to explain
     * @param originalQuestion the original user question for context
     * @return a human-readable explanation of what the query does
     */
    public String generateExplanation(String sql, String originalQuestion) {
        log.info("Generating explanation for SQL query");

        String prompt = buildExplanationPrompt(sql, originalQuestion);
        return callGemini(prompt);
    }

    // ─── Private helpers ───────────────────────────────────────────────────────

    private String buildSqlGenerationPrompt(String question) {
        return """
                You are a PostgreSQL expert. Your only job is to write SQL queries.
                
                Schema:
                %s
                
                Rules (MUST follow all of them):
                - Return ONLY the raw SQL query. Nothing else.
                - Use PostgreSQL syntax exclusively.
                - ONLY write SELECT statements (or CTEs using WITH ... SELECT).
                - NEVER write INSERT, UPDATE, DELETE, DROP, ALTER, TRUNCATE, CREATE, MERGE.
                - Do NOT include markdown code fences (no ```sql or ```).
                - Do NOT include any explanation or commentary.
                - Do NOT include a trailing semicolon.
                - Alias computed columns with descriptive names.
                - Use table aliases for clarity in joins.
                - Limit results to 100 rows maximum if no explicit limit is given.
                
                Question: %s
                
                SQL:""".formatted(schemaProvider.getSchemaDescription(), question);
    }

    private String buildExplanationPrompt(String sql, String originalQuestion) {
        return """
                You are a business analyst explaining database query results to a non-technical audience.
                
                Original question: %s
                
                SQL query that was executed:
                %s
                
                Provide a clear, concise business explanation (2–4 sentences) that:
                - Explains what data the query retrieves in plain English
                - Describes any filtering, grouping, or sorting applied
                - States the business insight the result provides
                - Avoids technical SQL jargon
                
                Explanation:""".formatted(originalQuestion, sql);
    }

    private String callGemini(String prompt) {
        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                },
                "generationConfig", Map.of(
                        "temperature", 0.1,
                        "maxOutputTokens", 1024
                )
        );

        try {
            String responseBody = webClient.post()
                    .uri(uriBuilder -> uriBuilder.queryParam("key", geminiApiKey).build())
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            return extractTextFromResponse(responseBody);

        } catch (WebClientResponseException e) {
            log.error("Gemini API responded with status {}: {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new GeminiServiceException(
                    "Gemini API returned an error: " + e.getStatusCode() + ". Check your API key and quota.", e);
        } catch (Exception e) {
            log.error("Failed to call Gemini API: {}", e.getMessage(), e);
            throw new GeminiServiceException("Failed to contact Gemini AI service: " + e.getMessage(), e);
        }
    }

    private String extractTextFromResponse(String responseBody) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            JsonNode candidates = root.path("candidates");

            if (candidates.isEmpty()) {
                String errorMessage = root.path("error").path("message").asText("Unknown error");
                throw new GeminiServiceException("Gemini returned no candidates. Error: " + errorMessage);
            }

            String text = candidates.get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();

            if (text.isBlank()) {
                throw new GeminiServiceException("Gemini returned an empty response.");
            }

            return text.trim();

        } catch (GeminiServiceException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to parse Gemini response: {}", responseBody, e);
            throw new GeminiServiceException("Failed to parse Gemini response: " + e.getMessage(), e);
        }
    }

    private String cleanSqlResponse(String rawResponse) {
        String cleaned = rawResponse.trim();

        // Remove markdown code fences if Gemini ignored that instruction
        if (cleaned.startsWith("```")) {
            cleaned = cleaned.replaceAll("^```(sql)?\\s*", "").replaceAll("\\s*```$", "").trim();
        }

        // Remove trailing semicolon
        if (cleaned.endsWith(";")) {
            cleaned = cleaned.substring(0, cleaned.length() - 1).trim();
        }

        return cleaned;
    }
}
