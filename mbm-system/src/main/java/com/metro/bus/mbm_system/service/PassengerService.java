package com.metro.bus.mbm_system.service;

import com.metro.bus.mbm_system.dto.PassengerRequest;
import com.metro.bus.mbm_system.entity.Bus;
import com.metro.bus.mbm_system.entity.Passenger;
import com.metro.bus.mbm_system.repository.BusRepository;
import com.metro.bus.mbm_system.repository.PassengerRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class PassengerService {
    private final PassengerRepository passengers;
    private final BusRepository buses;

    public PassengerService(PassengerRepository passengers, BusRepository buses) {
        this.passengers = passengers;
        this.buses = buses;
    }

    @Transactional(readOnly = true)
    public List<Passenger> findAll() {
        return passengers.findAll(Sort.by("firstName", "lastName"));
    }

    public Passenger create(PassengerRequest request) {
        Passenger passenger = new Passenger();
        apply(passenger, request);
        return passengers.save(passenger);
    }

    public Passenger update(Long id, PassengerRequest request) {
        Passenger passenger = get(id);
        apply(passenger, request);
        return passengers.save(passenger);
    }

    public void delete(Long id) {
        passengers.delete(get(id));
    }

    private Passenger get(Long id) {
        return passengers.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Passenger not found"));
    }

    private void apply(Passenger passenger, PassengerRequest request) {
        Bus bus = findBusWithFreeSeat(passenger, request.busId());
        passenger.setFirstName(request.firstName().trim());
        passenger.setLastName(request.lastName().trim());
        passenger.setEmail(request.email().trim().toLowerCase());
        passenger.setPhone(request.phone() == null ? "" : request.phone().trim());
        passenger.setBus(bus);
    }

    /** Business rule: a bus cannot hold more passengers than it has seats. */
    private Bus findBusWithFreeSeat(Passenger passenger, Long busId) {
        if (busId == null) {
            return null;
        }
        Bus bus = buses.findById(busId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Bus not found"));
        boolean alreadyOnThisBus = passenger.getBus() != null && passenger.getBus().getId().equals(busId);
        if (!alreadyOnThisBus && passengers.countByBus_Id(busId) >= bus.getCapacity()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Bus " + bus.getBusNumber() + " is full");
        }
        return bus;
    }
}
