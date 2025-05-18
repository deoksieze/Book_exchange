package com.example.FinalProject.controller;

import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.services.BookService;
import com.example.FinalProject.util.JwtUtil;
import com.example.FinalProject.util.MockConfig;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BookController.class)
@Import(MockConfig.class)
class BookControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private BookService bookService;

    @Autowired
    private JwtUtil jwtUtil;

    @Test
    void createBook_shouldReturn201() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(1L);

        String json = """
                {
                  "title": "1984",
                  "author": "Orwell",
                  "yearReleased": 1949,
                  "description": "Dystopia",
                  "condition": "GOOD",
                  "address": "Campus 1"
                }
                """;

        mockMvc.perform(post("/books")
                        .header("Authorization", "Bearer test-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated());

        verify(bookService).CreateBook(any(), eq(1L));
    }

    @Test
    void getBookById_shouldReturnBook() throws Exception {
        BookItem book = new BookItem();
        book.setId(1L);
        book.setTitle("Test Book");
        book.setAuthor("Author");

        when(bookService.FindBookById(1L)).thenReturn(book);

        mockMvc.perform(get("/books/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Test Book"))
                .andExpect(jsonPath("$.author").value("Author"));
    }

    @Test
    void makeBookUnavailable_shouldCallService() throws Exception {
        Claims claims = mock(Claims.class);
        when(jwtUtil.parsToken(anyString())).thenReturn(claims);
        when(jwtUtil.extractUserId(claims)).thenReturn(5L);

        mockMvc.perform(put("/books/unavailable/1")
                        .header("Authorization", "Bearer token"))
                .andExpect(status().isOk());

        verify(bookService).makeBookUnavailable(1L, 5L);
    }
}
