package com.campusconnect.repository;

import com.campusconnect.model.AppNotification;
import com.campusconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<AppNotification, Long> {
    List<AppNotification> findByUserOrderByCreatedAtDesc(User user);
}
