package com.example.FinalProject.controller;

import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.BookFilter;
import com.example.FinalProject.entity.dto.BookList;
import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.services.BookService;
import com.example.FinalProject.util.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/books")
@AllArgsConstructor
public class BookController {

    private final BookService bookService;
    private final JwtUtil jwtUtil;


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void createBook(@Valid @RequestBody BookDto bookDto,
                           @RequestHeader("Authorization") String authHeader) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        bookService.CreateBook(bookDto, userId);
    }

    @GetMapping("/{id}")
    public BookItem getBookById(@PathVariable long id) {
        return bookService.FindBookById(id);
    }

    @PostMapping("/filtered")
    public BookList getBooksFiltered(@RequestBody(required = false) BookFilter bookFilter) {
        if (bookFilter == null) {
            bookFilter = new BookFilter(); // или значения по умолчанию
        }
        return bookService.FindBooksWithFilters(bookFilter);
    }

    @PutMapping("/{id}")
    public void updateBookById(@PathVariable long id, @RequestBody BookDto bookDto,
                               @RequestHeader("Authorization") String authHeader) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        bookService.updateBookById(id, bookDto, userId);
    }

    @DeleteMapping("/{id}")
    public void deleteBookById(@PathVariable long id,
                               @RequestHeader("Authorization") String authHeader) {
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        bookService.deleteBookById(id, userId);
    }

    @PutMapping("/unavailable/{id}")
    public void makeBookUnavailable(@PathVariable long id,
                                    @RequestHeader("Authorization") String authHeader){
        Claims claims = jwtUtil.parsToken(authHeader);
        Long userId = jwtUtil.extractUserId(claims);
        bookService.makeBookUnavailable(id, userId);
    }
}
