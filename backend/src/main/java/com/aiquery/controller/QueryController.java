package com.aiquery.controller;

import com.aiquery.dto.HealthResponse;
import com.aiquery.dto.QueryResultResponse;
import com.aiquery.dto.QuestionRequest;
import com.aiquery.service.QueryOrchestrationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller exposing the AI Query Engine endpoints.
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
@Slf4j
@Tag(name = "AI Query Engine", description = "Natural language to SQL query API")
public class QueryController {

    private final QueryOrchestrationService orchestrationService;

    public QueryController(QueryOrchestrationService orchestrationService) {
        this.orchestrationService = orchestrationService;
    }

    /**
     * Converts a natural language question into SQL, executes it, and returns results.
     */
    @PostMapping("/query")
    @Operation(
            summary = "Execute a natural language query",
            description = "Converts the question to SQL using Gemini AI, validates it, executes it, and returns results with an explanation."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Query executed successfully",
                    content = @Content(schema = @Schema(implementation = QueryResultResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid request"),
            @ApiResponse(responseCode = "403", description = "Unsafe SQL detected"),
            @ApiResponse(responseCode = "502", description = "Gemini AI service error"),
            @ApiResponse(responseCode = "422", description = "SQL execution error")
    })
    public ResponseEntity<QueryResultResponse> query(@Valid @RequestBody QuestionRequest request) {
        log.info("Received query request: {}", request.getQuestion());
        QueryResultResponse response = orchestrationService.process(request.getQuestion());
        return ResponseEntity.ok(response);
    }

    /**
     * Health check endpoint.
     */
    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Returns the application health status.")
    public ResponseEntity<HealthResponse> health() {
        return ResponseEntity.ok(HealthResponse.builder()
                .status("UP")
                .application("AI Query Engine")
                .version("1.0.0")
                .build());
    }
}
