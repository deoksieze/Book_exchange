package com.example.FinalProject.controller;

import com.example.FinalProject.entity.model.Exchange;
import com.example.FinalProject.services.ExchangeService;
import com.example.FinalProject.util.JwtUtil;
import io.jsonwebtoken.Claims;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/exchanges")
@RestController
@AllArgsConstructor
public class ExchangeController {
    private final ExchangeService exchangeService;
    private final JwtUtil jwtUtil;

    @PostMapping("/{bookId}")
    @ResponseStatus(HttpStatus.CREATED)
    public void createExchange(@RequestHeader("Authorization") String authHeader,
                               @PathVariable long bookId) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        exchangeService.createExchange(userId, bookId);
    }

    @PutMapping("/confirm/{exchangeId}")
    public void confirmExchange(@RequestHeader("Authorization") String authHeader,
                                @PathVariable long exchangeId) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        exchangeService.confirmExchange(userId, exchangeId);
    }

    @PutMapping("/reject/{exchangeId}")
    public void rejectExchange(@RequestHeader("Authorization") String authHeader,
                               @PathVariable long exchangeId) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        exchangeService.rejectExchange(userId, exchangeId);
    }

    @GetMapping("/sent")
    public List<Exchange> getMyExchangesSended(
            @RequestHeader("Authorization") String authHeader) {

        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        return exchangeService.getExchangesByRequester(userId);
    }

    @GetMapping("/received")
    public List<Exchange> getMyExchangesRecieved(
            @RequestHeader("Authorization") String authHeader) {

        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        return exchangeService.getExchangesByCreator(userId);
    }

}
