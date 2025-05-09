package com.example.FinalProject.entity.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class UserDto {
    @NotBlank
    private String name;

    @NotBlank
    private String contacts;

    private int age;
}
