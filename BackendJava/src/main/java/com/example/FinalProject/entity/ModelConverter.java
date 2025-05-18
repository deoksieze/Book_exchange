package com.example.FinalProject.entity;

import com.example.FinalProject.entity.dto.BookDto;
import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.entity.model.User;
import org.springframework.stereotype.Component;

@Component
public class ModelConverter {

    public BookDto BookModel2DtoConvert (BookItem bookItem) {
        BookDto bookDto = new BookDto(
                bookItem.getTitle(), bookItem.getAuthor(), bookItem.getYearReleased(),
                bookItem.getDescription(), bookItem.getCondition(),
                bookItem.getAddress(), bookItem.isAvailable(), bookItem.getUserId()
        );
        return bookDto;
    }

    public BookItem BookDto2ModelConvert (BookDto bookDto) {
        BookItem bookItem = new BookItem();

        bookItem.setTitle(bookDto.getTitle());
        bookItem.setAuthor(bookDto.getAuthor());
        bookItem.setYearReleased(bookDto.getYearReleased());
        bookItem.setDescription(bookDto.getDescription());
        bookItem.setCondition(bookDto.getCondition());
        bookItem.setAddress(bookDto.getAddress());
        bookItem.setAvailable(bookItem.isAvailable());

        return bookItem;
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
