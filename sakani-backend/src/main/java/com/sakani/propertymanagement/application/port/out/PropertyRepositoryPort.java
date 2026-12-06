package com.sakani.propertymanagement.application.port.out;

import com.sakani.propertymanagement.domain.model.Property;
import com.sakani.propertymanagement.domain.model.PropertyStatus;

import java.util.List;
import java.util.Optional;

public interface PropertyRepositoryPort {

    Property save(Property property);
    Optional<Property> findById(Long id);
    List<Property> findAll();
    List<Property> findByStatus(PropertyStatus status);
    List<Property> findByOwnerId(Long ownerId);
    boolean existsById(Long id);
    void deleteById(Long id);
    
}

