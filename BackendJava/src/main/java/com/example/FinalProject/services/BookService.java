package com.example.FinalProject.services;

import com.example.FinalProject.entity.ModelConverter;
import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.BookFilter;
import com.example.FinalProject.entity.dto.BookList;
import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.exception.ForbiddenException;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.services.interfaces.BookRepository;
import com.example.FinalProject.services.specifications.BookSpecifications;
import lombok.AllArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class BookService {
    private BookRepository bookRepository;
    private ModelConverter modelConverter;

    public void CreateBook (BookDto bookDto, Long userId) {
        BookItem bookItem = modelConverter.BookDto2ModelConvert(bookDto);
        bookItem.setUserId(userId);
        bookRepository.save(bookItem);
    }

    public BookItem FindBookById (Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с id" + id + "не найдена"));
    }

    public BookList FindBooksWithFilters(BookFilter bookFilter) {
        Specification<BookItem> spec = Specification.where(BookSpecifications.hasAuthor(bookFilter.getAuthor()))
                .and(BookSpecifications.hasName(bookFilter.getTitle()))
                .and(BookSpecifications.hasCondition(bookFilter.getCondition()))
                .and(BookSpecifications.hasMaxYear(bookFilter.getMaxYear()))
                .and(BookSpecifications.hasMinYear(bookFilter.getMinYear()))
                .and(BookSpecifications.hasUserId(bookFilter.getUserId()));

        BookList bookList = new BookList();
        bookList.setItems(bookRepository.findAll(spec));
        bookList.setTotal(bookList.getItems().size());

        return bookList;
    }

    public void updateBookById(Long id, BookDto bookDto, Long userId) {
        BookItem bookItem = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с ID " + id + " не найдена"));

        if (bookItem.getUserId() != userId) {
            throw new ForbiddenException("Вы не владелец этой книги");
        };

        if (bookDto.getTitle() != null && !bookDto.getTitle().isBlank()) {
            bookItem.setTitle(bookDto.getTitle());
        }

        if (bookDto.getAuthor() != null && !bookDto.getAuthor().isBlank()) {
            bookItem.setAuthor(bookDto.getAuthor());
        }

        if (bookDto.getYearReleased() != null) {
            bookItem.setYearReleased(bookDto.getYearReleased());
        }

        if (bookDto.getDescription() != null && !bookDto.getDescription().isBlank()) {
            bookItem.setDescription(bookDto.getDescription());
        }

        if (bookDto.getCondition() != null) {
            bookItem.setCondition(bookDto.getCondition());
        }

        if (bookDto.getAddress() != null) {
            bookItem.setAddress(bookDto.getAddress());
        }

        bookRepository.save(bookItem);
    }

    public void deleteBookById(Long id, Long userId) {
        BookItem bookItem = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с ID " + id + " не найдена"));

        if (bookItem.getUserId() != userId) {
            throw new ForbiddenException("Вы не владелец этой книги");
        };
        bookRepository.deleteById(id);
    }

    public void makeBookUnavailable(Long id, Long userId) {
        BookItem bookItem = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с ID " + id + " не найдена"));

        if (bookItem.getUserId() != userId) {
            throw new ForbiddenException("Вы не владелец этой книги");
        };

        bookItem.setAvailable(false);
        bookRepository.save(bookItem);

    }

}
