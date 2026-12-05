package com.sakani.propertymanagement.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
@AllArgsConstructor
public class Property {

    private Long id;
    private String title;
    private String description;
    private String address;
    private String city;
    private BigDecimal monthlyPrice;
    private Double area;
    private PropertyStatus status;
    private PropertyType type;
    private Long ownerId;

    public static Property createNew(String title, String description, String address, String city,
                                     BigDecimal monthlyPrice, Double area, PropertyType type,
                                     Long ownerId) {
        validate(title, address, city, monthlyPrice, area, type, ownerId);
        return Property.builder()
                .title(title)
                .description(description)
                .address(address)
                .city(city)
                .monthlyPrice(monthlyPrice)
                .area(area)
                .status(PropertyStatus.AVAILABLE)
                .type(type)
                .ownerId(ownerId)
                .build();
    }

    public void updateDetails(String title, String description, String address, String city,
                              BigDecimal monthlyPrice, Double area, PropertyType type) {
        validate(title, address, city, monthlyPrice, area, type, this.ownerId);
        this.title = title;
        this.description = description;
        this.address = address;
        this.city = city;
        this.monthlyPrice = monthlyPrice;
        this.area = area;
        this.type = type;
    }

    public void changeStatus(PropertyStatus newStatus) {
        if (newStatus == null) {
            throw new IllegalArgumentException("Property status cannot be null.");
        }
        if (this.status == PropertyStatus.RENTED && newStatus == PropertyStatus.UNDER_MAINTENANCE) {
            throw new IllegalStateException("Cannot put a currently rented property directly under maintenance.");
        }
        this.status = newStatus;
    }

    public boolean isAvailable() {
        return this.status == PropertyStatus.AVAILABLE;
    }

    private static void validate(String title, String address, String city, BigDecimal monthlyPrice,
                                 Double area, PropertyType type, Long ownerId) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Property title is required.");
        }
        if (address == null || address.isBlank()) {
            throw new IllegalArgumentException("Property address is required.");
        }
        if (city == null || city.isBlank()) {
            throw new IllegalArgumentException("Property city is required.");
        }
        if (monthlyPrice == null || monthlyPrice.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Monthly price must be strictly greater than zero.");
        }
        if (area == null || area <= 0) {
            throw new IllegalArgumentException("Property area must be strictly greater than zero.");
        }
        if (type == null) {
            throw new IllegalArgumentException("Property type is required.");
        }
        if (ownerId == null) {
            throw new IllegalArgumentException("Owner ID is required.");
        }
    }
}