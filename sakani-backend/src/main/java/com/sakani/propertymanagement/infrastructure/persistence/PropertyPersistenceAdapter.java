package com.sakani.propertymanagement.infrastructure.persistence;

import com.sakani.propertymanagement.application.port.out.PropertyRepositoryPort;
import com.sakani.propertymanagement.domain.model.Property;
import com.sakani.propertymanagement.domain.model.PropertyStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class PropertyPersistenceAdapter implements PropertyRepositoryPort {

    private final SpringDataPropertyRepository jpaRepository;
    private final PropertyPersistenceMapper mapper;

    @Override
    public Property save(Property property) {
        PropertyJpaEntity entity = mapper.toEntity(property);
        PropertyJpaEntity savedEntity = jpaRepository.save(entity);
        return mapper.toDomain(savedEntity);
    }

    @Override
    public Optional<Property> findById(Long id) {
        return jpaRepository.findById(id)
                .map(mapper::toDomain);
    }

    @Override
    public List<Property> findAll() {
        return jpaRepository.findAll()
                .stream()
                .map(mapper::toDomain)
                .toList();
    }

    @Override
    public List<Property> findByStatus(PropertyStatus status) {
        return jpaRepository.findByStatus(status)
                .stream()
                .map(mapper::toDomain)
                .toList();
    }

    @Override
    public List<Property> findByOwnerId(Long ownerId) {
        return jpaRepository.findByOwnerId(ownerId)
                .stream()
                .map(mapper::toDomain)
                .toList();
    }

    @Override
    public boolean existsById(Long id) {
        return jpaRepository.existsById(id);
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }
}