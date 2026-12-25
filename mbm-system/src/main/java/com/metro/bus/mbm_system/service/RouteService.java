package com.metro.bus.mbm_system.service;

import com.metro.bus.mbm_system.dto.RouteRequest;
import com.metro.bus.mbm_system.entity.Route;
import com.metro.bus.mbm_system.repository.BusRepository;
import com.metro.bus.mbm_system.repository.RouteRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class RouteService {
    private final RouteRepository routes;
    private final BusRepository buses;

    public RouteService(RouteRepository routes, BusRepository buses) {
        this.routes = routes;
        this.buses = buses;
    }

    @Transactional(readOnly = true)
    public List<Route> findAll() {
        return routes.findAll(Sort.by("routeCode"));
    }

    public Route create(RouteRequest request) {
        Route route = new Route();
        apply(route, request);
        return routes.save(route);
    }

    public Route update(Long id, RouteRequest request) {
        Route route = get(id);
        apply(route, request);
        return routes.save(route);
    }

    public void delete(Long id) {
        Route route = get(id);
        if (buses.existsByRoute_Id(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Reassign the buses on this route before deleting it");
        }
        routes.delete(route);
    }

    private Route get(Long id) {
        return routes.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Route not found"));
    }

    private void apply(Route route, RouteRequest request) {
        route.setRouteCode(request.routeCode().trim());
        route.setName(request.name().trim());
        route.setOrigin(request.origin().trim());
        route.setDestination(request.destination().trim());
    }
}
