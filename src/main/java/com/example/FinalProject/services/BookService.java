package com.example.FinalProject.services;

import com.example.FinalProject.entity.ModelConverter;
import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.BookFilter;
import com.example.FinalProject.entity.dto.BookList;
import com.example.FinalProject.entity.model.Book;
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

    public void CreateBook (BookDto bookDto) {
        Book book = modelConverter.BookDto2ModelConvert(bookDto);
        bookRepository.save(book);
    }

    public Book FindBookById (Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с id" + id + "не найдена"));
    }

    public BookList FindBooksWithFilters(BookFilter bookFilter) {
        Specification<Book> spec = Specification.where(BookSpecifications.hasAuthor(bookFilter.getAuthor()))
                .and(BookSpecifications.hasName(bookFilter.getTitle()))
                .and(BookSpecifications.hasCondition(bookFilter.getCondition()))
                .and(BookSpecifications.hasMaxYear(bookFilter.getMaxYear()))
                .and(BookSpecifications.hasMinYear(bookFilter.getMinYear()));

        BookList bookList = new BookList();
        bookList.setItems(bookRepository.findAll(spec));
        bookList.setTotal(bookList.getItems().size());

        return bookList;
    }

    public void updateBookById(Long id, BookDto bookDto) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (bookDto.getTitle() != null && !bookDto.getTitle().isBlank()) {
            book.setTitle(bookDto.getTitle());
        }

        if (bookDto.getAuthor() != null && !bookDto.getAuthor().isBlank()) {
            book.setAuthor(bookDto.getAuthor());
        }

        if (bookDto.getYearReleased() != null) {
            book.setYearReleased(bookDto.getYearReleased());
        }

        if (bookDto.getDescription() != null && !bookDto.getDescription().isBlank()) {
            book.setDescription(bookDto.getDescription());
        }

        if (bookDto.getCondition() != null) {
            book.setCondition(bookDto.getCondition());
        }

        bookRepository.save(book);
    }

    public void deleteBookById(Long id) {
        bookRepository.deleteById(id);
    }

}
