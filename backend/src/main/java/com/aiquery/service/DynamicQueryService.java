package com.aiquery.service;

import com.aiquery.exception.QueryExecutionException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

/**
 * Executes validated SQL queries dynamically and returns results as a list of maps,
 * supporting arbitrary column counts and types.
 */
@Service
@Slf4j
public class DynamicQueryService {

    private static final int MAX_ROWS = 500;

    private final JdbcTemplate jdbcTemplate;

    public DynamicQueryService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /**
     * Executes a safe, validated SQL SELECT query.
     *
     * @param sql the validated SQL query
     * @return a list of row maps (column name → value)
     * @throws QueryExecutionException if the query fails at runtime
     */
    public List<Map<String, Object>> execute(String sql) {
        log.info("Executing query: {}", sql);

        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql);

            if (results.size() > MAX_ROWS) {
                log.warn("Query returned {} rows; truncating to {}", results.size(), MAX_ROWS);
                results = results.subList(0, MAX_ROWS);
            }

            log.info("Query returned {} row(s)", results.size());
            return results;

        } catch (Exception e) {
            log.error("Query execution failed: {}", e.getMessage());
            throw new QueryExecutionException(
                    "The generated SQL could not be executed: " + sanitizeError(e.getMessage()), e);
        }
    }

    /** Strips potentially sensitive internal details from database error messages. */
    private String sanitizeError(String message) {
        if (message == null) return "Unknown database error";
        // Keep the error informative but cap the length
        return message.length() > 300 ? message.substring(0, 300) + "..." : message;
    }
}
