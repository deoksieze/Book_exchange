package com.example.FinalProject.entity.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "books")
@Getter
@Setter
public class BookItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private long userId;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    @Column
    private int yearReleased;

    @Column
    private String description;

    @Column
    private Condition condition;

    @Column(nullable = false)
    private String address;

    @Column
    private boolean isAvailable;

}
