package com.sakani.identity.application.usecase;

import com.sakani.identity.application.dto.AuthResponse;
import com.sakani.identity.application.dto.LoginRequest;
import com.sakani.identity.application.port.in.LoginUseCase;
import com.sakani.identity.application.port.out.PasswordEncoderPort;
import com.sakani.identity.application.port.out.TokenProviderPort;
import com.sakani.identity.application.port.out.UserRepositoryPort;
import com.sakani.identity.domain.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoginService implements LoginUseCase {

    private final UserRepositoryPort userRepositoryPort;
    private final PasswordEncoderPort passwordEncoderPort;
    private final TokenProviderPort tokenProviderPort;

    @Override
    public AuthResponse login(LoginRequest request) {
        User user = userRepositoryPort.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Email or password incorrect"));

        boolean isPasswordValid = passwordEncoderPort.matches(request.password(), user.getPassword());
        if (!isPasswordValid) {
            throw new IllegalArgumentException("Email or password incorrect");
        }

        String token = tokenProviderPort.generateToken(user);

        return new AuthResponse(
                token,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFirstName(),
                user.getLastName(),
                user.getRole()
        );
    }
}


