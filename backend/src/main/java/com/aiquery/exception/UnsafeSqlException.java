package com.aiquery.exception;

/**
 * Thrown when a generated SQL query fails safety validation.
 */
public class UnsafeSqlException extends RuntimeException {

    public UnsafeSqlException(String message) {
        super(message);
    }
}
