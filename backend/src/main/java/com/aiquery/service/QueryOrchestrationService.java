package com.aiquery.service;

import com.aiquery.dto.QueryResultResponse;
import com.aiquery.util.SqlValidator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

/**
 * Orchestrates the full natural-language-to-SQL pipeline:
 * <ol>
 *   <li>Generate SQL from the question via Gemini</li>
 *   <li>Validate the SQL for safety</li>
 *   <li>Execute the SQL against PostgreSQL</li>
 *   <li>Generate a business explanation via Gemini</li>
 *   <li>Return the composed result</li>
 * </ol>
 */
@Service
@Slf4j
public class QueryOrchestrationService {

    private final GeminiService geminiService;
    private final SqlValidator sqlValidator;
    private final DynamicQueryService dynamicQueryService;

    public QueryOrchestrationService(
            GeminiService geminiService,
            SqlValidator sqlValidator,
            DynamicQueryService dynamicQueryService) {
        this.geminiService = geminiService;
        this.sqlValidator = sqlValidator;
        this.dynamicQueryService = dynamicQueryService;
    }

    /**
     * Processes a natural language question and returns the full query result.
     *
     * @param question the user's business question
     * @return {@link QueryResultResponse} containing SQL, explanation, and results
     */
    public QueryResultResponse process(String question) {
        log.info("Processing question: {}", question);
        long start = System.currentTimeMillis();

        // 1. Generate SQL
        String sql = geminiService.generateSql(question);

        // 2. Validate safety
        sqlValidator.validate(sql);

        // 3. Execute
        List<Map<String, Object>> results = dynamicQueryService.execute(sql);

        // 4. Generate explanation
        String explanation = geminiService.generateExplanation(sql, question);

        long elapsed = System.currentTimeMillis() - start;
        log.info("Pipeline completed in {}ms, {} rows returned", elapsed, results.size());

        return QueryResultResponse.builder()
                .question(question)
                .sql(sql)
                .explanation(explanation)
                .results(results)
                .rowCount(results.size())
                .executionTimeMs(elapsed)
                .build();
    }
}
