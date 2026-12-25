package com.metro.bus.mbm_system.dto;

import com.metro.bus.mbm_system.entity.BusStatus;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** What the client is allowed to send when creating or updating a bus. */
public record BusRequest(
        @NotBlank(message = "Bus number is required") @Size(max = 30) String busNumber,
        @NotBlank(message = "Registration number is required") @Size(max = 30) String registrationNumber,
        @NotBlank(message = "Model is required") @Size(max = 80) String model,
        @NotNull(message = "Capacity is required")
        @Min(value = 1, message = "Capacity must be at least 1")
        @Max(value = 200, message = "Capacity cannot exceed 200") Integer capacity,
        @NotNull(message = "Status is required") BusStatus status,
        Long routeId) {
}
