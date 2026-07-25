package com.campusconnect.repository;

import com.campusconnect.model.CampusEvent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CampusEventRepository extends JpaRepository<CampusEvent, Long> {
}
