package com.sakani.propertymanagement.application.dto;

import com.sakani.propertymanagement.domain.model.Property;
import com.sakani.propertymanagement.domain.model.PropertyStatus;
import com.sakani.propertymanagement.domain.model.PropertyType;

import java.math.BigDecimal;

public record PropertyResponse(
        Long id,
        String title,
        String description,
        String address,
        String city,
        BigDecimal monthlyPrice,
        Double area,
        PropertyStatus status,
        PropertyType type,
        Long ownerId
) 
{
    public static PropertyResponse fromDomain(Property property) {
        return new PropertyResponse(
                property.getId(),
                property.getTitle(),
                property.getDescription(),
                property.getAddress(),
                property.getCity(),
                property.getMonthlyPrice(),
                property.getArea(),
                property.getStatus(),
                property.getType(),
                property.getOwnerId()
        );
    }
}