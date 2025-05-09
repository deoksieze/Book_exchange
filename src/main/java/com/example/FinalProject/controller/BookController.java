package com.example.FinalProject.controller;

import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.BookFilter;
import com.example.FinalProject.entity.dto.BookList;
import com.example.FinalProject.entity.model.Book;
import com.example.FinalProject.services.BookService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/books")
@AllArgsConstructor
public class BookController {

    private final BookService bookService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void createBook(@Valid @RequestBody BookDto bookDto) {
        bookService.CreateBook(bookDto);
    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable long id) {
        return bookService.FindBookById(id);
    }

    @GetMapping
    public BookList getBooksFiltered(@RequestBody BookFilter bookFilter) {
        return bookService.FindBooksWithFilters(bookFilter);
    }

    @PutMapping("/{id}")
    public void updateBookById(@PathVariable long id, @RequestBody BookDto bookDto) {
        bookService.updateBookById(id, bookDto);
    }

    @DeleteMapping("/{id}")
    public void deleteBookById(@PathVariable long id) {
        bookService.deleteBookById(id);
    }
}
