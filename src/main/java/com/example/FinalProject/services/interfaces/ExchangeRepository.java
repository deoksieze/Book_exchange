package com.example.FinalProject.services.interfaces;

import com.example.FinalProject.entity.model.Exchange;
import com.example.FinalProject.entity.model.ExchangeStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExchangeRepository extends JpaRepository<Exchange, Long> {
    List<Exchange> findAllByRequesterId(Long requesterId);
    List<Exchange> findAllByCreatorId(Long creatorId);
    long countByExchangeStatus(ExchangeStatus status);
}
