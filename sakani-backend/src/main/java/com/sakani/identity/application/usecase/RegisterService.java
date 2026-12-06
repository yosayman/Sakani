package com.sakani.identity.application.usecase;

import com.sakani.identity.application.dto.AuthResponse;
import com.sakani.identity.application.dto.RegisterRequest;
import com.sakani.identity.application.port.in.RegisterUseCase;
import com.sakani.identity.application.port.out.PasswordEncoderPort;
import com.sakani.identity.application.port.out.TokenProviderPort;
import com.sakani.identity.application.port.out.UserRepositoryPort;
import com.sakani.identity.domain.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RegisterService implements RegisterUseCase {

    private final UserRepositoryPort userRepositoryPort;
    private final PasswordEncoderPort passwordEncoderPort;
    private final TokenProviderPort tokenProviderPort;

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepositoryPort.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email is already in use");
        }

        String encodedPassword = passwordEncoderPort.encode(request.password());

        User user = User.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .username(request.username())
                .email(request.email())
                .password(encodedPassword)
                .phoneNumber(request.phoneNumber())
                .address(request.address())
                .role(request.role())
                .build();
            
        User savedUser = userRepositoryPort.save(user);

        String token = tokenProviderPort.generateToken(savedUser);

        return new AuthResponse(
                token,
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getFirstName(),
                savedUser.getLastName(),
                savedUser.getRole()
        );
    }
}
