package com.example.FinalProject.entity;

import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.Book;
import com.example.FinalProject.entity.model.User;
import org.springframework.stereotype.Component;

@Component
public class ModelConverter {

    public BookDto BookModel2DtoConvert (Book book) {
        BookDto bookDto = new BookDto(
                book.getTitle(), book.getAuthor(), book.getYearReleased(),
                book.getDescription(), book.getCondition()
        );
        return bookDto;
    }

    public Book BookDto2ModelConvert (BookDto bookDto) {
        Book book = new Book();

        book.setTitle(bookDto.getTitle());
        book.setAuthor(bookDto.getAuthor());
        book.setYearReleased(bookDto.getYearReleased());
        book.setDescription(bookDto.getDescription());
        book.setCondition(bookDto.getCondition());

        return book;
    }

    public UserDto UserModel2DtoConvert (User user) {
        UserDto userDto = new UserDto(
                user.getName(), user.getContacts(), user.getAge()
        );

        return userDto;
    }

    public User UserDto2ModelConvert (UserDto userDto) {
        User user = new User();

        user.setAge(userDto.getAge());
        user.setName(userDto.getName());
        user.setContacts(userDto.getContacts());

        return user;
    }
}
