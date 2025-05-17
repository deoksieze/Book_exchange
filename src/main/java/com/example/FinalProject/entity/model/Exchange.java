package com.example.FinalProject.entity.model;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "exchange")
@Getter
@Setter
@NoArgsConstructor
public class Exchange {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private long bookId;

    @Column(nullable = false)
    private long creatorId;

    @Column(nullable = false)
    private long requesterId;

    @Column(nullable = false)
    private ExchangeStatus exchangeStatus;

    @Column
    private String creatorName;

    @Column
    private String bookTitle;

    @Column
    private String requesterName;
}
