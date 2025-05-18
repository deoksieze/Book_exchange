package com.example.FinalProject.services.interfaces;

import com.example.FinalProject.entity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}
