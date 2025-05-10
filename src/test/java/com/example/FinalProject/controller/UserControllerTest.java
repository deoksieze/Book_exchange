package com.example.FinalProject.controller;

import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.entity.model.User;
import com.example.FinalProject.services.UserService;
import com.example.FinalProject.util.JwtUtil;
import com.example.FinalProject.util.MockConfig;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class)
@Import(MockConfig.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;


    @Test
    void createUser_shouldReturn201() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(1L);
        when(jwtUtil.extractRole(claims)).thenReturn(Role.USER);

        String json = """
                {
                  "name": "Test User",
                  "contacts": "test@example.com",
                  "age": 22
                }
                """;

        mockMvc.perform(post("/users")
                        .header("Authorization", "Bearer dummy-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated());

        verify(userService).createUser(any(UserDto.class), eq(1L), eq(Role.USER));
    }

    @Test
    void getMe_shouldReturnUser() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(1L);
        when(claims.get("role", String.class)).thenReturn("USER");

        User user = new User();
        user.setId(1L);
        user.setName("Alice");
        user.setContacts("alice@books.io");
        user.setAge(30);

        when(userService.getUserById(1L)).thenReturn(user);

        mockMvc.perform(get("/users/me")
                        .header("Authorization", "Bearer dummy-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Alice"))
                .andExpect(jsonPath("$.contacts").value("alice@books.io"))
                .andExpect(jsonPath("$.age").value(30));
    }

    @Test
    void updateUser_shouldCallServiceIfSameUser() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(5L);
        when(jwtUtil.extractRole(claims)).thenReturn(Role.USER);

        String json = """
                {
                  "name": "Updated",
                  "contacts": "new@example.com",
                  "age": 40
                }
                """;

        mockMvc.perform(put("/users/5")
                        .header("Authorization", "Bearer dummy-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isOk());

        verify(userService).updateUserById(eq(5L), any(UserDto.class));
    }

    @Test
    void updateUser_shouldReturn403IfNotSameUserOrAdmin() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(2L);
        when(jwtUtil.extractRole(claims)).thenReturn(Role.USER);

        String json = """
                {
                  "name": "Updated",
                  "contacts": "new@example.com",
                  "age": 40
                }
                """;

        mockMvc.perform(put("/users/99")
                        .header("Authorization", "Bearer dummy-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isForbidden());
    }
}
