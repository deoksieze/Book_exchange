package com.example.FinalProject.entity.dto;

import com.example.FinalProject.entity.model.Condition;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
@NoArgsConstructor
public class BookDto {

    @NotBlank
    private String title;

    @NotBlank
    private String author;

    private Integer yearReleased;

    private String description;

    private Condition condition;

    @NotBlank
    private String address;

    private boolean isAvailable;

    private long userId;
}
