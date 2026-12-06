package com.sakani.propertymanagement.application.usecase;

import com.sakani.propertymanagement.application.dto.CreatePropertyCommand;
import com.sakani.propertymanagement.application.dto.PropertyResponse;
import com.sakani.propertymanagement.application.dto.UpdatePropertyCommand;
import com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand;
import com.sakani.propertymanagement.application.port.out.PropertyRepositoryPort;
import com.sakani.propertymanagement.domain.exception.PropertyNotFoundException;
import com.sakani.propertymanagement.domain.model.Property;
import com.sakani.propertymanagement.domain.model.PropertyStatus;
import com.sakani.propertymanagement.domain.model.PropertyType;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PropertyServiceTest {

    @Mock
    private PropertyRepositoryPort propertyRepositoryPort;

    @InjectMocks
    private PropertyService propertyService;

    @Test
    @DisplayName("Should create and save a new property successfully")
    void shouldCreatePropertySuccessfully() {
        // Arrange
        CreatePropertyCommand command = new CreatePropertyCommand(
                "Appartement F3",
                "Lumineux et calme",
                "45 Boulevard Mohammed V",
                "Errachidia",
                new BigDecimal("2600.00"),
                85.0,
                PropertyType.APARTMENT,
                10L
        );

        Property savedProperty = Property.builder()
                .id(1L)
                .title(command.title())
                .description(command.description())
                .address(command.address())
                .city(command.city())
                .monthlyPrice(command.monthlyPrice())
                .area(command.area())
                .status(PropertyStatus.AVAILABLE)
                .type(command.type())
                .ownerId(command.ownerId())
                .build();

        when(propertyRepositoryPort.save(any(Property.class))).thenReturn(savedProperty);

        // Act
        PropertyResponse response = propertyService.createProperty(command);

        // Assert
        assertThat(response).isNotNull();
        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.title()).isEqualTo("Appartement F3");
        assertThat(response.status()).isEqualTo(PropertyStatus.AVAILABLE);
        verify(propertyRepositoryPort, times(1)).save(any(Property.class));
    }

    @Test
    @DisplayName("Should update existing property details successfully")
    void shouldUpdatePropertySuccessfully() {
        // Arrange
        Long propertyId = 1L;
        Property existingProperty = Property.builder()
                .id(propertyId)
                .title("Ancien titre")
                .description("Ancienne desc")
                .address("Ancienne adresse")
                .city("Errachidia")
                .monthlyPrice(new BigDecimal("2000.00"))
                .area(60.0)
                .status(PropertyStatus.AVAILABLE)
                .type(PropertyType.APARTMENT)
                .ownerId(10L)
                .build();

        UpdatePropertyCommand command = new UpdatePropertyCommand(
                "Nouveau titre",
                "Nouvelle desc",
                "Nouvelle adresse",
                "Meknès",
                new BigDecimal("2900.00"),
                90.0,
                PropertyType.VILLA
        );

        when(propertyRepositoryPort.findById(propertyId)).thenReturn(Optional.of(existingProperty));
        when(propertyRepositoryPort.save(any(Property.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        PropertyResponse response = propertyService.updateProperty(propertyId, command);

        // Assert
        assertThat(response.title()).isEqualTo("Nouveau titre");
        assertThat(response.city()).isEqualTo("Meknès");
        assertThat(response.monthlyPrice()).isEqualByComparingTo("2900.00");
        assertThat(response.type()).isEqualTo(PropertyType.VILLA);
        verify(propertyRepositoryPort).save(existingProperty);
    }

    @Test
    @DisplayName("Should throw PropertyNotFoundException when updating non-existent property")
    void shouldThrowNotFoundWhenUpdatingMissingProperty() {
        // Arrange
        Long missingId = 99L;
        UpdatePropertyCommand command = new UpdatePropertyCommand(
                "Titre", "Desc", "Adresse", "Errachidia",
                new BigDecimal("2000.00"), 60.0, PropertyType.APARTMENT
        );
        when(propertyRepositoryPort.findById(missingId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> propertyService.updateProperty(missingId, command))
                .isInstanceOf(PropertyNotFoundException.class)
                .hasMessage("Property not found with ID: 99");

        verify(propertyRepositoryPort, never()).save(any());
    }

    @Test
    @DisplayName("Should change property status successfully")
    void shouldChangePropertyStatusSuccessfully() {
        // Arrange
        Long propertyId = 1L;
        Property property = Property.builder()
                .id(propertyId)
                .title("Studio")
                .address("Hay El Matar")
                .city("Errachidia")
                .monthlyPrice(new BigDecimal("1500.00"))
                .area(30.0)
                .status(PropertyStatus.AVAILABLE)
                .type(PropertyType.STUDIO)
                .ownerId(10L)
                .build();

        when(propertyRepositoryPort.findById(propertyId)).thenReturn(Optional.of(property));
        when(propertyRepositoryPort.save(any(Property.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        PropertyResponse response = propertyService.changePropertyStatus(
                propertyId,
                new UpdatePropertyStatusCommand(PropertyStatus.RENTED)
        );

        // Assert
        assertThat(response.status()).isEqualTo(PropertyStatus.RENTED);
        verify(propertyRepositoryPort).save(property);
    }

    @Test
    @DisplayName("Should delete property when ID exists")
    void shouldDeletePropertySuccessfully() {
        // Arrange
        Long propertyId = 1L;
        when(propertyRepositoryPort.existsById(propertyId)).thenReturn(true);

        // Act
        propertyService.deleteProperty(propertyId);

        // Assert
        verify(propertyRepositoryPort, times(1)).deleteById(propertyId);
    }

    @Test
    @DisplayName("Should throw PropertyNotFoundException when deleting non-existent property")
    void shouldThrowNotFoundWhenDeletingMissingProperty() {
        // Arrange
        Long missingId = 99L;
        when(propertyRepositoryPort.existsById(missingId)).thenReturn(false);

        // Act & Assert
        assertThatThrownBy(() -> propertyService.deleteProperty(missingId))
                .isInstanceOf(PropertyNotFoundException.class);

        verify(propertyRepositoryPort, never()).deleteById(any());
    }

    @Test
    @DisplayName("Should return property by ID when it exists")
    void shouldGetPropertyByIdSuccessfully() {
        // Arrange
        Long propertyId = 1L;
        Property property = Property.builder()
                .id(propertyId)
                .title("Villa calme")
                .address("Route de Tinejdad")
                .city("Errachidia")
                .monthlyPrice(new BigDecimal("4500.00"))
                .area(180.0)
                .status(PropertyStatus.AVAILABLE)
                .type(PropertyType.VILLA)
                .ownerId(10L)
                .build();

        when(propertyRepositoryPort.findById(propertyId)).thenReturn(Optional.of(property));

        // Act
        PropertyResponse response = propertyService.getPropertyById(propertyId);

        // Assert
        assertThat(response.id()).isEqualTo(propertyId);
        assertThat(response.title()).isEqualTo("Villa calme");
    }

    @Test
    @DisplayName("Should return list of properties filtered by status")
    void shouldGetPropertiesByStatus() {
        // Arrange
        Property availableProperty = Property.builder()
                .id(1L)
                .title("Studio disponible")
                .address("Rue Atlas")
                .city("Errachidia")
                .monthlyPrice(new BigDecimal("1400.00"))
                .area(28.0)
                .status(PropertyStatus.AVAILABLE)
                .type(PropertyType.STUDIO)
                .ownerId(10L)
                .build();

        when(propertyRepositoryPort.findByStatus(PropertyStatus.AVAILABLE))
                .thenReturn(List.of(availableProperty));

        // Act
        List<PropertyResponse> results = propertyService.getPropertiesByStatus(PropertyStatus.AVAILABLE);

        // Assert
        assertThat(results).hasSize(1);
        assertThat(results.get(0).status()).isEqualTo(PropertyStatus.AVAILABLE);
    }

    @Test
    @DisplayName("Should return list of properties filtered by owner ID")
    void shouldGetPropertiesByOwner() {
        // Arrange
        Long ownerId = 10L;
        Property ownerProperty = Property.builder()
                .id(1L)
                .title("Appartement centre")
                .address("Avenue Moulay Ali Cherif")
                .city("Errachidia")
                .monthlyPrice(new BigDecimal("2200.00"))
                .area(70.0)
                .status(PropertyStatus.AVAILABLE)
                .type(PropertyType.APARTMENT)
                .ownerId(ownerId)
                .build();

        when(propertyRepositoryPort.findByOwnerId(ownerId))
                .thenReturn(List.of(ownerProperty));

        // Act
        List<PropertyResponse> results = propertyService.getPropertiesByOwner(ownerId);

        // Assert
        assertThat(results).hasSize(1);
        assertThat(results.get(0).ownerId()).isEqualTo(ownerId);
    }
}