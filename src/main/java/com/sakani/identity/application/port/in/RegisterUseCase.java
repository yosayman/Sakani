package com.sakani.identity.application.port.in;

import com.sakani.identity.application.dto.AuthResponse;
import com.sakani.identity.application.dto.RegisterRequest;

public interface RegisterUseCase {
    AuthResponse register(RegisterRequest request);
}














