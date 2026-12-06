package com.sakani.propertymanagement.application.dto;

import com.sakani.propertymanagement.domain.model.PropertyStatus;
import jakarta.validation.constraints.NotNull;

public record UpdatePropertyStatusCommand(
        @NotNull(message = "New status is required")
        PropertyStatus status
) {}





