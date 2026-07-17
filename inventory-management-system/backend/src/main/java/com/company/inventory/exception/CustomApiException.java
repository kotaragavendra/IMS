package com.company.inventory.exception;

import org.springframework.http.HttpStatus;
import lombok.Getter;

@Getter
public class CustomApiException extends RuntimeException {

    private final HttpStatus status;

    public CustomApiException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }
}
