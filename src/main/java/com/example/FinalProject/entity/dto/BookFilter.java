package com.example.FinalProject.entity.dto;

import com.example.FinalProject.entity.model.Condition;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookFilter {
    private String author;
    private String title;
    private Condition condition;
    private Integer maxYear;
    private Integer minYear;
    private Long userId;
}
