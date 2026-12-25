package com.metro.bus.mbm_system.repository;

import com.metro.bus.mbm_system.entity.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BusRepository extends JpaRepository<Bus, Long> {
    boolean existsByRoute_Id(Long routeId);

    @Query("select b from Bus b left join b.route r where " +
            "lower(b.busNumber) like lower(concat('%', :query, '%')) or " +
            "lower(b.registrationNumber) like lower(concat('%', :query, '%')) or " +
            "lower(b.model) like lower(concat('%', :query, '%')) or " +
            "lower(r.name) like lower(concat('%', :query, '%')) or " +
            "lower(r.origin) like lower(concat('%', :query, '%')) or " +
            "lower(r.destination) like lower(concat('%', :query, '%'))")
    List<Bus> search(@Param("query") String query);
}