package com.metro.bus.mbm_system.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {
    @Bean
    OpenAPI mbmsOpenAPI(){
        return new OpenAPI().info(new Info()
        .title("Metro Bus Management System API")
        .version("1.0")
        .description("")
    );
    }
}
