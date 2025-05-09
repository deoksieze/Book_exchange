package com.example.FinalProject.controller;

import com.example.FinalProject.entity.dto.AdminStatisticsDto;
import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.exception.ForbiddenException;
import com.example.FinalProject.services.AdminService;
import com.example.FinalProject.util.JwtUtil;
import io.jsonwebtoken.Claims;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/admin")
@AllArgsConstructor
public class AdminController {
    private JwtUtil jwtUtil;
    private AdminService adminService;

    @GetMapping("/statistics")
    public AdminStatisticsDto getStatistics(@RequestHeader("Authorization") String token) {
        Claims claims = jwtUtil.parsToken(token);
        Role role = jwtUtil.extractRole(claims);
        if (role != Role.ADMIN) throw new ForbiddenException("Только для администратора");

        return adminService.getStatistics();
    }

    @DeleteMapping("/book/{id}")
    public ResponseEntity<?> deleteCard(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id) {

        Claims claims = jwtUtil.parsToken(token);
        Role role = jwtUtil.extractRole(claims);
        if (role != Role.ADMIN) throw new ForbiddenException("Только для администратора");

        adminService.deleteCardById(id);
        return ResponseEntity.noContent().build();
    }


}
