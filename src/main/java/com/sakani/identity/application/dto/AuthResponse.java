package com.sakani.identity.application.dto;

import com.sakani.identity.domain.model.Role;

public record AuthResponse(
    String token,
    Long id,
    String username,
    String email,
    String firstName,
    String lastName,
    Role role
) {}



