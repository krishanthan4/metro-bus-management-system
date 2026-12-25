package com.metro.bus.mbm_system;

import com.metro.bus.mbm_system.dto.BusRequest;
import com.metro.bus.mbm_system.dto.PassengerRequest;
import com.metro.bus.mbm_system.entity.Bus;
import com.metro.bus.mbm_system.entity.BusStatus;
import com.metro.bus.mbm_system.service.BusService;
import com.metro.bus.mbm_system.service.PassengerService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:mbm_test;DB_CLOSE_DELAY=-1",
        "spring.datasource.username=sa",
        "spring.datasource.password="
})
@Transactional // every test is rolled back, so tests do not affect each other
class MbmSystemApplicationTests {

    @Autowired
    BusService busService;

    @Autowired
    PassengerService passengerService;

    @Test
    void cannotAssignMorePassengersThanSeats() {
        Bus bus = busService.create(new BusRequest("T-1", "REG-1", "Test", 1, BusStatus.ACTIVE, null));
        passengerService.create(new PassengerRequest("A", "One", "a@test.com", "", bus.getId()));

        assertThrows(ResponseStatusException.class, () -> passengerService.create(
                new PassengerRequest("B", "Two", "b@test.com", "", bus.getId())));
    }

    @Test
    void cannotDeleteBusThatHasPassengers() {
        Bus bus = busService.create(new BusRequest("T-2", "REG-2", "Test", 10, BusStatus.ACTIVE, null));
        passengerService.create(new PassengerRequest("C", "Three", "c@test.com", "", bus.getId()));

        assertThrows(ResponseStatusException.class, () -> busService.delete(bus.getId()));
    }
}
