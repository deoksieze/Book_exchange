package com.example.FinalProject.services;

import com.example.FinalProject.entity.model.*;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.exception.UnauthorizedException;
import com.example.FinalProject.services.interfaces.BookRepository;
import com.example.FinalProject.services.interfaces.ExchangeRepository;
import com.example.FinalProject.services.interfaces.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ExchangeServiceTest {

    private ExchangeRepository exchangeRepository;
    private BookRepository bookRepository;
    private UserRepository userRepository;
    private ExchangeService exchangeService;

    @BeforeEach
    void setUp() {
        exchangeRepository = mock(ExchangeRepository.class);
        bookRepository = mock(BookRepository.class);
        userRepository = mock(UserRepository.class);
        exchangeService = new ExchangeService(exchangeRepository, bookRepository, userRepository);
    }

    @Test
    void createExchange_shouldSaveExchangeIfBookAndUserExist() {
        long userId = 1L;
        long bookId = 10L;
        User user = new User();
        user.setId(userId);

        when(bookRepository.findById(bookId)).thenReturn(Optional.of(new BookItem(bookId, userId, "Book", "Author", 2020, "Nice", Condition.GOOD, "Campus", true)));
        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        exchangeService.createExchange(userId, bookId);

        ArgumentCaptor<Exchange> captor = ArgumentCaptor.forClass(Exchange.class);
        verify(exchangeRepository).save(captor.capture());

        Exchange saved = captor.getValue();
        assertEquals(userId, saved.getRequesterId());
        assertEquals(bookId, saved.getBookId());
        assertEquals(ExchangeStatus.PENDING, saved.getExchangeStatus());
    }

    @Test
    void createExchange_shouldThrowIfBookNotFound() {
        when(bookRepository.findById(10L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> exchangeService.createExchange(1L, 10L));
    }

    @Test
    void confirmExchange_shouldSetStatusIfUserIsOwner() {
        long bookId = 10L;
        long exchangeId = 2L;
        long userId = 1L;

        Exchange exchange = new Exchange();
        exchange.setBookId(bookId);

        BookItem book = new BookItem();
        book.setId(bookId);
        book.setUserId(userId);

        when(exchangeRepository.findById(exchangeId)).thenReturn(Optional.of(exchange));
        when(bookRepository.findById(bookId)).thenReturn(Optional.of(book));

        exchangeService.confirmExchange(userId, exchangeId);

        assertEquals(ExchangeStatus.CONFIRMED, exchange.getExchangeStatus());
        verify(exchangeRepository).save(exchange);
    }

    @Test
    void confirmExchange_shouldThrowIfUserIsNotOwner() {
        Exchange exchange = new Exchange();
        exchange.setBookId(5L);

        BookItem book = new BookItem();
        book.setId(5L);
        book.setUserId(999L); // not the same

        when(exchangeRepository.findById(1L)).thenReturn(Optional.of(exchange));
        when(bookRepository.findById(5L)).thenReturn(Optional.of(book));

        assertThrows(UnauthorizedException.class, () -> exchangeService.confirmExchange(1L, 1L));
    }

    @Test
    void getExchangesByRequester_shouldDelegateToRepo() {
        exchangeService.getExchangesByRequester(123L);
        verify(exchangeRepository).findAllByRequesterId(123L);
    }
}
