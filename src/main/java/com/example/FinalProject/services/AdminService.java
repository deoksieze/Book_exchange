package com.example.FinalProject.services;

import com.example.FinalProject.entity.dto.AdminStatisticsDto;
import com.example.FinalProject.entity.model.ExchangeStatus;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.services.interfaces.BookRepository;
import com.example.FinalProject.services.interfaces.ExchangeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final BookRepository bookRepository;
    private final ExchangeRepository exchangeRepository;

    public AdminStatisticsDto getStatistics() {
        long totalBooks = bookRepository.count();
        long totalExchanges = exchangeRepository.count();
        long confirmed = exchangeRepository.countByExchangeStatus(ExchangeStatus.CONFIRMED);
        long rejected = exchangeRepository.countByExchangeStatus(ExchangeStatus.REJECTED);

        return new AdminStatisticsDto(totalBooks, totalExchanges, confirmed, rejected);
    }

    public void deleteCardById(Long id) {
        if (!bookRepository.existsById(id)) {
            throw new ResourceNotFoundException("Книга не найдена");
        }
        bookRepository.deleteById(id);
    }

}

