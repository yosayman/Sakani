package com.sakani.propertymanagement.domain.exception;

import com.sakani.core.exceptions.ResourceNotFoundException;

public class PropertyNotFoundException extends ResourceNotFoundException {

    public PropertyNotFoundException(Long id) {
        super("Property not found with ID: " + id);
    }
}