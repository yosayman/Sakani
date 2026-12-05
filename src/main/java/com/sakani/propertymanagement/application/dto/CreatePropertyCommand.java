package com.sakani.propertymanagement.application.dto;

import com.sakani.propertymanagement.domain.model.PropertyType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record CreatePropertyCommand(
        @NotBlank(message = "Title is required")
        String title,

        String description,

        @NotBlank(message = "Address is required")
        String address,

        @NotBlank(message = "City is required")
        String city,

        @NotNull(message = "Monthly price is required")
        @Positive(message = "Monthly price must be positive")
        BigDecimal monthlyPrice,

        @NotNull(message = "Area is required")
        @Positive(message = "Area must be positive")
        Double area,

        @NotNull(message = "Property type is required")
        PropertyType type,

        @NotNull(message = "Owner ID is required")
        Long ownerId
) {}