package com.example.FinalProject.entity.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity // Помечает класс как сущность, теперь можно её использовать в ORM
@Table(name = "users") // Указывает имя таблицы
@Getter
@Setter
public class User {

    @Id // Помечает поле как первичный ключ
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Автоматическая генерация ID
    private Long id;

    @Column(nullable = false) // Поле не может быть NULL
    private String login;

    @Column(nullable = false, unique = true) // Поле уникально
    private String password;
}
