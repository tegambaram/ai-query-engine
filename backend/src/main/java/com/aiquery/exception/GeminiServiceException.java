package com.aiquery.exception;

/**
 * Thrown when the Gemini API call fails or returns an unexpected response.
 */
public class GeminiServiceException extends RuntimeException {

    public GeminiServiceException(String message) {
        super(message);
    }

    public GeminiServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}
