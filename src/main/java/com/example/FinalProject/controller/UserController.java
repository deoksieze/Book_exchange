package com.example.FinalProject.controller;

import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.entity.model.User;
import com.example.FinalProject.exception.ForbiddenException;
import com.example.FinalProject.services.UserService;
import com.example.FinalProject.util.JwtUtil;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.jsonwebtoken.*;

import java.util.Objects;


@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class UserController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void createUser(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody @Valid UserDto userDto) {

        Claims claims = jwtUtil.parsToken(authHeader);

        Long userId = jwtUtil.extractUserId(claims);
        Role role = jwtUtil.extractRole(claims);

        userService.createUser(userDto, userId, role);
    }

    @PutMapping("/{id}")
    public void updateUser(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody UserDto userDto,
            @PathVariable Long id) {

        Claims claims = jwtUtil.parsToken(authHeader);

        Long userId = jwtUtil.extractUserId(claims);
        Role role = jwtUtil.extractRole(claims);

        if (Objects.equals(userId, id) || role == Role.ADMIN){
            userService.updateUserById(userId, userDto);
        } else {
            throw new ForbiddenException("Нет прав на изменение этого пользователя");
        }
    }

    @GetMapping("/me")
    public ResponseEntity<User> getMe(@RequestHeader("Authorization") String authHeader) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        String role = claims.get("role", String.class);

            return ResponseEntity.ok(userService.getUserById(userId));
    }
}
