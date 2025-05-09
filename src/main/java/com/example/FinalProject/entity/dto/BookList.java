package com.example.FinalProject.entity.dto;

import com.example.FinalProject.entity.model.BookItem;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class BookList {
    private int total;
    private List<BookItem> items;
}
