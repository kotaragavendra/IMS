package com.company.inventory.service;

import com.company.inventory.dto.request.LoginRequest;
import com.company.inventory.dto.request.RegisterRequest;
import com.company.inventory.dto.response.JwtResponse;

public interface AuthService {

    JwtResponse login(LoginRequest request);

    void register(RegisterRequest request);
}
