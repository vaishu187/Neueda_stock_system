package com.example.demo.exception;

public class InvalidTradeOperationException extends RuntimeException {

    public InvalidTradeOperationException(String message) {
        super(message);
    }

}
