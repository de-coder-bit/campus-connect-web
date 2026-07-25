package com.campusconnect.repository;

import com.campusconnect.model.User;
import com.campusconnect.model.UserMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserMatchRepository extends JpaRepository<UserMatch, Long> {
    List<UserMatch> findByRequester(User requester);
}
