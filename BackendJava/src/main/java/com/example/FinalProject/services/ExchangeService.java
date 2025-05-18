package com.example.FinalProject.services;

import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.entity.model.Exchange;
import com.example.FinalProject.entity.model.ExchangeStatus;
import com.example.FinalProject.entity.model.User;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.exception.UnauthorizedException;
import com.example.FinalProject.services.interfaces.BookRepository;
import com.example.FinalProject.services.interfaces.ExchangeRepository;
import com.example.FinalProject.services.interfaces.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ExchangeService {
    private final ExchangeRepository exchangeRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public void createExchange(long userId, long bookId) {
        BookItem book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Книга с id" + bookId + "не найдена"));

        User user = userRepository.findById(userId)
                .orElseThrow(()-> new ResourceNotFoundException("Пользователь с id" + userId + "не найден"));

        User userCreator = userRepository.findById(book.getUserId())
                .orElseThrow(()-> new ResourceNotFoundException("Пользователь с id" + userId + "не найден"));

        Exchange exchange = new Exchange();
        exchange.setBookId(bookId);
        exchange.setCreatorId(book.getUserId());
        exchange.setRequesterId(userId);
        exchange.setExchangeStatus(ExchangeStatus.PENDING);
        exchange.setBookTitle(book.getTitle());
        exchange.setRequesterName(user.getName());
        exchange.setCreatorName(userCreator.getName());
        exchangeRepository.save(exchange);
    }

    public void confirmExchange(long userId, long exchangeId) {
        Exchange exchange = exchangeRepository.findById(exchangeId)
                .orElseThrow(() -> new ResourceNotFoundException("Обмен с id" + exchangeId  + "не найдена"));

        BookItem book = bookRepository.findById(exchange.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException("Книга с id" + exchange.getBookId()  + "не найдена"));

        if (book.getUserId() != userId) {
            throw new UnauthorizedException("Вы не имеет права изменить этот обмен");
        }

        exchange.setExchangeStatus(ExchangeStatus.CONFIRMED);
        exchangeRepository.save(exchange);
    }

    public void rejectExchange(long userId, long exchangeId) {
        Exchange exchange = exchangeRepository.findById(exchangeId)
                .orElseThrow(() -> new ResourceNotFoundException("Обмен с id" + exchangeId  + "не найдена"));

        BookItem book = bookRepository.findById(exchange.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException("Книга с id" + exchange.getBookId()  + "не найдена"));

        if (book.getUserId() != userId) {
            throw new UnauthorizedException("Вы не имеет права изменить этот обмен");
        }

        exchange.setExchangeStatus(ExchangeStatus.REJECTED);
        exchangeRepository.save(exchange);
    }

    public List<Exchange> getExchangesByRequester(long userId) {
        return exchangeRepository.findAllByRequesterId(userId);
    }

    public List<Exchange> getExchangesByCreator(long userId) {
        return exchangeRepository.findAllByCreatorId(userId);
    }
}
