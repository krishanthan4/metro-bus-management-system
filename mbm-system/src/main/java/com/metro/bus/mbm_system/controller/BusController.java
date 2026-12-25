package com.metro.bus.mbm_system.controller;

import com.metro.bus.mbm_system.dto.BusRequest;
import com.metro.bus.mbm_system.entity.Bus;
import com.metro.bus.mbm_system.service.BusService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Tag(name = "Bus API")
@RestController
@RequestMapping("/api/buses")
public class BusController {
    private final BusService service;

    public BusController(BusService service) {
        this.service = service;
    }

    @GetMapping
    public List<Bus> find(@RequestParam(required = false) String q) {
        return service.find(q);
    }

    @GetMapping("/{id}")
    public Bus get(@PathVariable Long id) {
        return service.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Bus create(@Valid @RequestBody BusRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public Bus update(@PathVariable Long id, @Valid @RequestBody BusRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
