package com.metro.bus.mbm_system.service;

import com.metro.bus.mbm_system.dto.BusRequest;
import com.metro.bus.mbm_system.entity.Bus;
import com.metro.bus.mbm_system.entity.Route;
import com.metro.bus.mbm_system.repository.BusRepository;
import com.metro.bus.mbm_system.repository.PassengerRepository;
import com.metro.bus.mbm_system.repository.RouteRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class BusService {
    private final BusRepository buses;
    private final RouteRepository routes;
    private final PassengerRepository passengers;

    public BusService(BusRepository buses, RouteRepository routes, PassengerRepository passengers) {
        this.buses = buses;
        this.routes = routes;
        this.passengers = passengers;
    }

    @Transactional(readOnly = true)
    public List<Bus> find(String query) {
        return query == null || query.isBlank()
                ? buses.findAll(Sort.by("busNumber"))
                : buses.search(query.trim());
    }

    @Transactional(readOnly = true)
    public Bus get(Long id) {
        return buses.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bus not found"));
    }

    public Bus create(BusRequest request) {
        Bus bus = new Bus();
        apply(bus, request);
        return buses.save(bus);
    }

    public Bus update(Long id, BusRequest request) {
        Bus bus = get(id);
        long assigned = passengers.countByBus_Id(id);
        if (request.capacity() < assigned) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Capacity cannot be lower than the " + assigned + " passengers already assigned");
        }
        apply(bus, request);
        return buses.save(bus);
    }

    public void delete(Long id) {
        Bus bus = get(id);
        if (passengers.countByBus_Id(id) > 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Reassign or remove the passengers on this bus before deleting it");
        }
        buses.delete(bus);
    }

    /** Copies the request values onto the entity. Shared by create and update. */
    private void apply(Bus bus, BusRequest request) {
        bus.setBusNumber(request.busNumber().trim());
        bus.setRegistrationNumber(request.registrationNumber().trim());
        bus.setModel(request.model().trim());
        bus.setCapacity(request.capacity());
        bus.setStatus(request.status());
        bus.setRoute(findRoute(request.routeId()));
    }

    private Route findRoute(Long routeId) {
        if (routeId == null) {
            return null;
        }
        return routes.findById(routeId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Route not found"));
    }
}
