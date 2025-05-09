package com.example.FinalProject.entity.dto;

public record AdminStatisticsDto(
        long totalBooks,
        long totalExchanges,
        long confirmedExchanges,
        long rejectedExchanges
) {}

