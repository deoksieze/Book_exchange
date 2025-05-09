package com.example.FinalProject.entity.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity // Помечает класс как сущность, теперь можно её использовать в ORM
@Table(name = "users") // Указывает имя таблицы
@Getter
@Setter
@NoArgsConstructor
public class User {

    @Id // Помечает поле как первичный ключ
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String contacts;

    @Column(nullable = false)
    private Role role;

    private int age;

}
