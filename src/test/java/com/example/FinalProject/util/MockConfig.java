package com.example.FinalProject.util;


import com.example.FinalProject.services.BookService;
import com.example.FinalProject.services.ExchangeService;
import com.example.FinalProject.services.UserService;
import org.mockito.Mockito;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;

@TestConfiguration
public class MockConfig {
    @Bean
    public UserService userService() {
        return Mockito.mock(UserService.class);
    }

    @Bean
    public JwtUtil jwtUtil() {
        return Mockito.mock(JwtUtil.class);
    }

    @Bean
    public BookService bookService() {
        return Mockito.mock(BookService.class);
    }

    @Bean public ExchangeService exchangeService() { return Mockito.mock(ExchangeService.class); }
}
