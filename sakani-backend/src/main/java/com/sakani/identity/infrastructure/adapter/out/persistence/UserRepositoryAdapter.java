package com.sakani.identity.infrastructure.adapter.out.persistence;

import com.sakani.identity.application.port.out.UserRepositoryPort;
import com.sakani.identity.domain.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class UserRepositoryAdapter implements UserRepositoryPort {

    private final SpringDataUserRepository springDataUserRepository;

    @Override
    public User save(User user) {
        // 1. تحويل Domain User إلى JPA Entity
        UserJpaEntity entity = UserMapper.toEntity(user);
        // 2. الحفظ عبر Spring Data
        UserJpaEntity savedEntity = springDataUserRepository.save(entity);
        // 3. تحويل النتيجة رجوعاً إلى Domain User وإرجاعها
        return UserMapper.toDomain(savedEntity);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return springDataUserRepository.findByEmail(email)
                .map(UserMapper::toDomain);
    }

    @Override
    public boolean existsByEmail(String email) {
        return springDataUserRepository.existsByEmail(email);
    }

    @Override
    public Optional<User> findById(Long id) {
        return springDataUserRepository.findById(id)
                .map(UserMapper::toDomain);
    }
}