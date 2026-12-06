package com.sakani.propertymanagement.domain.model;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class PropertyTest {

    @Test
    @DisplayName("Should create a new property with AVAILABLE status by default")
    void shouldCreateNewPropertySuccessfully() {
        // Arrange & Act
        Property property = Property.createNew(
                "Appartement moderne centre-ville",
                "Proche de toutes commodités",
                "12 Avenue Hassan II",
                "Errachidia",
                new BigDecimal("2500.00"),
                75.0,
                PropertyType.APARTMENT,
                1L
        );

        // Assert
        assertThat(property).isNotNull();
        assertThat(property.getTitle()).isEqualTo("Appartement moderne centre-ville");
        assertThat(property.getCity()).isEqualTo("Errachidia");
        assertThat(property.getMonthlyPrice()).isEqualByComparingTo("2500.00");
        assertThat(property.getStatus()).isEqualTo(PropertyStatus.AVAILABLE);
        assertThat(property.isAvailable()).isTrue();
    }

    @Test
    @DisplayName("Should throw IllegalArgumentException when monthly price is zero or negative")
    void shouldThrowExceptionWhenMonthlyPriceIsInvalid() {
        // Arrange
        BigDecimal invalidPrice = new BigDecimal("-500.00");

        // Act & Assert
        assertThatThrownBy(() -> Property.createNew(
                "Studio meublé",
                "Description",
                "Rue Atlas",
                "Errachidia",
                invalidPrice,
                35.0,
                PropertyType.STUDIO,
                1L
        ))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Monthly price must be strictly greater than zero.");
    }

    @Test
    @DisplayName("Should throw IllegalArgumentException when title is blank")
    void shouldThrowExceptionWhenTitleIsBlank() {
        assertThatThrownBy(() -> Property.createNew(
                "   ",
                "Description",
                "Rue Atlas",
                "Errachidia",
                new BigDecimal("1800.00"),
                40.0,
                PropertyType.STUDIO,
                1L
        ))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Property title is required.");
    }

    @Test
    @DisplayName("Should update property details successfully")
    void shouldUpdatePropertyDetails() {
        // Arrange
        Property property = Property.createNew(
                "Ancien titre",
                "Ancienne description",
                "Ancienne adresse",
                "Errachidia",
                new BigDecimal("2000.00"),
                60.0,
                PropertyType.APARTMENT,
                1L
        );

        // Act
        property.updateDetails(
                "Nouveau titre",
                "Nouvelle description",
                "Nouvelle adresse",
                "Meknès",
                new BigDecimal("2800.00"),
                80.0,
                PropertyType.VILLA
        );

        // Assert
        assertThat(property.getTitle()).isEqualTo("Nouveau titre");
        assertThat(property.getCity()).isEqualTo("Meknès");
        assertThat(property.getMonthlyPrice()).isEqualByComparingTo("2800.00");
        assertThat(property.getType()).isEqualTo(PropertyType.VILLA);
    }

    @Test
    @DisplayName("Should change status from AVAILABLE to RENTED")
    void shouldChangeStatusSuccessfully() {
        // Arrange
        Property property = Property.createNew(
                "Maison familiale",
                "Spacieuse",
                "Quartier Boutalamine",
                "Errachidia",
                new BigDecimal("3500.00"),
                120.0,
                PropertyType.HOUSE,
                1L
        );

        // Act
        property.changeStatus(PropertyStatus.RENTED);

        // Assert
        assertThat(property.getStatus()).isEqualTo(PropertyStatus.RENTED);
        assertThat(property.isAvailable()).isFalse();
    }

    @Test
    @DisplayName("Should throw IllegalStateException when moving a RENTED property directly to UNDER_MAINTENANCE")
    void shouldThrowExceptionWhenPuttingRentedPropertyUnderMaintenance() {
        // Arrange
        Property property = Property.createNew(
                "Studio étudiant",
                "Proche FST",
                "Hay El Matar",
                "Errachidia",
                new BigDecimal("1500.00"),
                30.0,
                PropertyType.STUDIO,
                1L
        );
        property.changeStatus(PropertyStatus.RENTED);

        // Act & Assert
        assertThatThrownBy(() -> property.changeStatus(PropertyStatus.UNDER_MAINTENANCE))
                .isInstanceOf(IllegalStateException.class)
                .hasMessage("Cannot put a currently rented property directly under maintenance.");
    }
}