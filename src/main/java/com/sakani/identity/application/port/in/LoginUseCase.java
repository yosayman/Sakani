package com.sakani.identity.application.port.in;

import com.sakani.identity.application.dto.AuthResponse;
import com.sakani.identity.application.dto.LoginRequest;

public interface LoginUseCase {
    AuthResponse login(LoginRequest request);
}





