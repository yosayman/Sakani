package com.sakani.propertymanagement.application.usecase;

import com.sakani.propertymanagement.application.dto.CreatePropertyCommand;
import com.sakani.propertymanagement.application.dto.PropertyResponse;
import com.sakani.propertymanagement.application.dto.UpdatePropertyCommand;
import com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand;
import com.sakani.propertymanagement.application.port.in.PropertyUseCase;
import com.sakani.propertymanagement.application.port.out.PropertyRepositoryPort;
import com.sakani.propertymanagement.domain.exception.PropertyNotFoundException;
import com.sakani.propertymanagement.domain.model.Property;
import com.sakani.propertymanagement.domain.model.PropertyStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PropertyService implements PropertyUseCase {

    private final PropertyRepositoryPort propertyRepositoryPort;

    @Override
    public PropertyResponse createProperty(CreatePropertyCommand command) {
        Property newProperty = Property.createNew(
                command.title(),
                command.description(),
                command.address(),
                command.city(),
                command.monthlyPrice(),
                command.area(),
                command.type(),
                command.ownerId()
        );

        Property savedProperty = propertyRepositoryPort.save(newProperty);
        return PropertyResponse.fromDomain(savedProperty);
    }

    @Override
    public PropertyResponse updateProperty(Long id, UpdatePropertyCommand command) {
        Property existingProperty = propertyRepositoryPort.findById(id)
                .orElseThrow(() -> new PropertyNotFoundException(id));

        existingProperty.updateDetails(
                command.title(),
                command.description(),
                command.address(),
                command.city(),
                command.monthlyPrice(),
                command.area(),
                command.type()
        );

        Property updatedProperty = propertyRepositoryPort.save(existingProperty);
        return PropertyResponse.fromDomain(updatedProperty);
    }

    @Override
    public PropertyResponse changePropertyStatus(Long id, UpdatePropertyStatusCommand command) {
        Property existingProperty = propertyRepositoryPort.findById(id)
                .orElseThrow(() -> new PropertyNotFoundException(id));

        existingProperty.changeStatus(command.status());

        Property updatedProperty = propertyRepositoryPort.save(existingProperty);
        return PropertyResponse.fromDomain(updatedProperty);
    }

    @Override
    public void deleteProperty(Long id) {
        if (!propertyRepositoryPort.existsById(id)) {
            throw new PropertyNotFoundException(id);
        }
        propertyRepositoryPort.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public PropertyResponse getPropertyById(Long id) {
        Property property = propertyRepositoryPort.findById(id)
                .orElseThrow(() -> new PropertyNotFoundException(id));
        return PropertyResponse.fromDomain(property);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PropertyResponse> getAllProperties() {
        return propertyRepositoryPort.findAll()
                .stream()
                .map(PropertyResponse::fromDomain)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PropertyResponse> getPropertiesByStatus(PropertyStatus status) {
        return propertyRepositoryPort.findByStatus(status)
                .stream()
                .map(PropertyResponse::fromDomain)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PropertyResponse> getPropertiesByOwner(Long ownerId) {
        return propertyRepositoryPort.findByOwnerId(ownerId)
                .stream()
                .map(PropertyResponse::fromDomain)
                .toList();
    }
}