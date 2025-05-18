package com.example.FinalProject.services;

import com.example.FinalProject.entity.ModelConverter;
import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.BookFilter;
import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.exception.ForbiddenException;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.services.interfaces.BookRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class BookServiceTest {

    private BookRepository bookRepository;
    private ModelConverter modelConverter;
    private BookService bookService;

    @BeforeEach
    void setUp() {
        bookRepository = mock(BookRepository.class);
        modelConverter = mock(ModelConverter.class);
        bookService = new BookService(bookRepository, modelConverter);
    }

    @Test
    void createBook_shouldConvertAndSave() {
        BookDto dto = new BookDto();
        BookItem model = new BookItem();
        when(modelConverter.BookDto2ModelConvert(dto)).thenReturn(model);

        bookService.CreateBook(dto, 1L);

        verify(modelConverter).BookDto2ModelConvert(dto);
        verify(bookRepository).save(model);
        assertEquals(1L, model.getUserId());
    }

    @Test
    void findBookById_shouldReturnIfExists() {
        BookItem book = new BookItem();
        when(bookRepository.findById(5L)).thenReturn(Optional.of(book));

        assertEquals(book, bookService.FindBookById(5L));
    }

    @Test
    void findBookById_shouldThrowIfNotFound() {
        when(bookRepository.findById(5L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> bookService.FindBookById(5L));
    }

    @Test
    void updateBook_shouldChangeFieldsIfOwner() {
        BookItem book = new BookItem();
        book.setUserId(1L);
        book.setAvailable(true);
        book.setTitle("Old");

        BookDto dto = new BookDto();
        dto.setTitle("New title");

        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));
        bookService.updateBookById(1L, dto, 1L);

        assertEquals("New title", book.getTitle());
        verify(bookRepository).save(book);
    }

    @Test
    void updateBook_shouldThrowIfNotOwner() {
        BookItem book = new BookItem();
        book.setUserId(2L); // другой владелец
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));

        assertThrows(ForbiddenException.class, () -> bookService.updateBookById(1L, new BookDto(), 1L));
    }

    @Test
    void deleteBook_shouldDeleteIfOwner() {
        BookItem book = new BookItem();
        book.setUserId(1L);
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));

        bookService.deleteBookById(1L, 1L);
        verify(bookRepository).deleteById(1L);
    }

    @Test
    void deleteBook_shouldThrowIfNotOwner() {
        BookItem book = new BookItem();
        book.setUserId(2L);
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));

        assertThrows(ForbiddenException.class, () -> bookService.deleteBookById(1L, 1L));
    }

    @Test
    void makeUnavailable_shouldSetFlag() {
        BookItem book = new BookItem();
        book.setUserId(1L);
        book.setAvailable(true);
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));

        bookService.makeBookUnavailable(1L, 1L);
        assertFalse(book.isAvailable());
        verify(bookRepository).save(book);
    }

    @Test
    void findBooksWithFilters_shouldCallRepo() {
        when(bookRepository.findAll(any(Specification.class))).thenReturn(List.of());
        BookFilter filter = new BookFilter();
        var result = bookService.FindBooksWithFilters(filter);
        assertNotNull(result);
        assertEquals(0, result.getTotal());
        verify(bookRepository).findAll(any(Specification.class));
    }
}
