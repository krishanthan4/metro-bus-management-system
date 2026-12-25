package com.metro.bus.mbm_system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RouteRequest(
        @NotBlank(message = "Route code is required") @Size(max = 30) String routeCode,
        @NotBlank(message = "Route name is required") @Size(max = 100) String name,
        @NotBlank(message = "Origin is required") @Size(max = 100) String origin,
        @NotBlank(message = "Destination is required") @Size(max = 100) String destination) {
}
