package com.sakani.propertymanagement.application.port.in;

import com.sakani.propertymanagement.application.dto.CreatePropertyCommand;
import com.sakani.propertymanagement.application.dto.PropertyResponse;
import com.sakani.propertymanagement.application.dto.UpdatePropertyCommand;
import com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand;
import com.sakani.propertymanagement.domain.model.PropertyStatus;

import java.util.List;

public interface PropertyUseCase {

    PropertyResponse createProperty(CreatePropertyCommand command);
    PropertyResponse updateProperty(Long id, UpdatePropertyCommand command);
    PropertyResponse changePropertyStatus(Long id, UpdatePropertyStatusCommand command);
    void deleteProperty(Long id);
    
    PropertyResponse getPropertyById(Long id);
    List<PropertyResponse> getAllProperties();
    List<PropertyResponse> getPropertiesByStatus(PropertyStatus status);
    List<PropertyResponse> getPropertiesByOwner(Long ownerId);
}