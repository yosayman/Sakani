package com.sakani.identity.application.port.out;

import com.sakani.identity.domain.model.User;

public interface TokenProviderPort {
    String generateToken(User user);
}








