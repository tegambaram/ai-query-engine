package com.aiquery.util;

import com.aiquery.exception.UnsafeSqlException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Validates SQL queries to ensure only safe SELECT statements are executed.
 * Blocks any Data Manipulation or Data Definition Language (DML/DDL) commands.
 */
@Component
@Slf4j
public class SqlValidator {

    private static final List<String> BLOCKED_KEYWORDS = List.of(
            "DROP", "DELETE", "UPDATE", "INSERT", "ALTER",
            "TRUNCATE", "CREATE", "MERGE", "EXECUTE", "EXEC",
            "GRANT", "REVOKE", "CALL", "COPY", "VACUUM",
            "REINDEX", "CLUSTER", "COMMENT"
    );

    private static final Pattern STATEMENT_DELIMITER = Pattern.compile(";\\s*\\S");
    private static final Pattern BLOCK_COMMENT = Pattern.compile("/\\*.*?\\*/", Pattern.DOTALL);
    private static final Pattern LINE_COMMENT = Pattern.compile("--.*$", Pattern.MULTILINE);

    /**
     * Validates that the given SQL is safe to execute.
     * Throws {@link UnsafeSqlException} if validation fails.
     *
     * @param sql the SQL string to validate
     */
    public void validate(String sql) {
        if (sql == null || sql.isBlank()) {
            throw new UnsafeSqlException("Generated SQL is empty or null.");
        }

        // Strip comments before analysing
        String stripped = stripComments(sql).trim();

        // Block multiple statements
        if (STATEMENT_DELIMITER.matcher(stripped).find()) {
            throw new UnsafeSqlException("Multiple SQL statements are not allowed.");
        }

        String upper = stripped.toUpperCase(Locale.ROOT);

        // Must start with SELECT or WITH (CTE)
        if (!upper.startsWith("SELECT") && !upper.startsWith("WITH")) {
            throw new UnsafeSqlException(
                    "Only SELECT queries are permitted. Received: " + upper.split("\\s+")[0]);
        }

        // Check for blocked keywords as whole words
        for (String keyword : BLOCKED_KEYWORDS) {
            Pattern pattern = Pattern.compile("\\b" + keyword + "\\b");
            if (pattern.matcher(upper).find()) {
                throw new UnsafeSqlException(
                        "Blocked keyword detected: " + keyword + ". Only SELECT queries are allowed.");
            }
        }

        log.debug("SQL validation passed for query starting with: {}",
                stripped.substring(0, Math.min(80, stripped.length())));
    }

    private String stripComments(String sql) {
        String result = BLOCK_COMMENT.matcher(sql).replaceAll(" ");
        result = LINE_COMMENT.matcher(result).replaceAll(" ");
        return result;
    }
}
