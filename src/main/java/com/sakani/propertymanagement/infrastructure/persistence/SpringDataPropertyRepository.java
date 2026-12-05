package com.sakani.propertymanagement.infrastructure.persistence;

import com.sakani.propertymanagement.domain.model.PropertyStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SpringDataPropertyRepository extends JpaRepository<PropertyJpaEntity, Long> {
    
    List<PropertyJpaEntity> findByStatus(PropertyStatus status);
    List<PropertyJpaEntity> findByOwnerId(Long ownerId);
}



