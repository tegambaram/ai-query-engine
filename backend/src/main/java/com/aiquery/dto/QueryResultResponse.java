package com.aiquery.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * Response DTO containing the original question, generated SQL,
 * business explanation, and dynamic query results.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QueryResultResponse {

    private String question;
    private String sql;
    private String explanation;
    private List<Map<String, Object>> results;
    private int rowCount;
    private long executionTimeMs;
}
