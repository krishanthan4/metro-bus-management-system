package com.metro.bus.mbm_system.repository;

import com.metro.bus.mbm_system.entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
    long countByBus_Id(Long busId);
}
