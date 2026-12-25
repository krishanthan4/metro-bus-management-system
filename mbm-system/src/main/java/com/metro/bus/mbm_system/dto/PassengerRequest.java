package com.metro.bus.mbm_system.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PassengerRequest(
        @NotBlank(message = "First name is required") @Size(max = 60) String firstName,
        @NotBlank(message = "Last name is required") @Size(max = 60) String lastName,
        @NotBlank(message = "Email is required") @Email(message = "Email is not valid") @Size(max = 120) String email,
        @Size(max = 30) String phone,
        Long busId) {
}
