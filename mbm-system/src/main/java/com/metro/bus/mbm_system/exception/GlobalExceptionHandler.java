package com.metro.bus.mbm_system.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.util.stream.Collectors;

/**
 * One place that turns exceptions into JSON errors of the form
 * {"status": 409, "detail": "readable message"}.
 * The parent class already handles ResponseStatusException.
 */
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

        /** A @Valid check on a request body failed. */
        @Override
        protected ResponseEntity<Object> handleMethodArgumentNotValid(
                        MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status,
                        WebRequest request) {
                String message = ex.getBindingResult().getFieldErrors().stream()
                                .map(error -> error.getDefaultMessage())
                                .collect(Collectors.joining(". "));
                return ResponseEntity.badRequest()
                                .body(ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, message));
        }

        /** The database rejected the change, usually because of a unique column. */
        @ExceptionHandler(DataIntegrityViolationException.class)
        public ProblemDetail handleDataIntegrity(DataIntegrityViolationException ex) {
                return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
                                "A record with the same bus number, registration number, route code or email already exists");
        }
}
