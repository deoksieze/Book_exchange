package com.example.FinalProject.controller;

import com.example.FinalProject.entity.model.Exchange;
import com.example.FinalProject.services.ExchangeService;
import com.example.FinalProject.util.JwtUtil;
import com.example.FinalProject.util.MockConfig;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;


@WebMvcTest(ExchangeController.class)
@Import(MockConfig.class)
class ExchangeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ExchangeService exchangeService;

    @Autowired
    private JwtUtil jwtUtil;

    @Test
    void createExchange_shouldReturn201() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(1L);

        mockMvc.perform(post("/exchanges/10")
                        .header("Authorization", "Bearer token"))
                .andExpect(status().isCreated());

        verify(exchangeService).createExchange(1L, 10L);
    }

    @Test
    void confirmExchange_shouldCallService() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(3L);

        mockMvc.perform(put("/exchanges/confirm/5")
                        .header("Authorization", "Bearer token"))
                .andExpect(status().isOk());

        verify(exchangeService).confirmExchange(3L, 5L);
    }

    @Test
    void getMyExchanges_Recieved_shouldReturnList() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(7L);

        Exchange ex = new Exchange();
        ex.setId(1L);
        ex.setBookId(10L);
        ex.setRequesterId(7L);

        when(exchangeService.getExchangesByRequester(7L)).thenReturn(List.of(ex));

        mockMvc.perform(get("/exchanges/exchanges")
                        .header("Authorization", "Bearer token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].bookId").value(10));
    }
}

