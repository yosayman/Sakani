package com.sakani.propertymanagement.infrastructure.persistence;

import com.sakani.propertymanagement.domain.model.Property;
import org.springframework.stereotype.Component;

@Component
public class PropertyPersistenceMapper {

    public PropertyJpaEntity toEntity(Property domain) {
        if (domain == null) return null;

        return PropertyJpaEntity.builder()
                .id(domain.getId())
                .title(domain.getTitle())
                .description(domain.getDescription())
                .address(domain.getAddress())
                .city(domain.getCity())
                .monthlyPrice(domain.getMonthlyPrice())
                .area(domain.getArea())
                .status(domain.getStatus())
                .type(domain.getType())
                .ownerId(domain.getOwnerId())
                .build();
    }

    public Property toDomain(PropertyJpaEntity entity) {
        if (entity == null) return null;

        return Property.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .description(entity.getDescription())
                .address(entity.getAddress())
                .city(entity.getCity())
                .monthlyPrice(entity.getMonthlyPrice())
                .area(entity.getArea())
                .status(entity.getStatus())
                .type(entity.getType())
                .ownerId(entity.getOwnerId())
                .build();
    }
}