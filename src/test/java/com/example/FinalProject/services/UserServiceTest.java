package com.example.FinalProject.services;

import com.example.FinalProject.entity.ModelConverter;
import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.entity.model.User;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.services.interfaces.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserServiceTest {

    private UserRepository userRepository;
    private ModelConverter modelConverter;
    private UserService userService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        modelConverter = mock(ModelConverter.class);
        userService = new UserService(userRepository, modelConverter);
    }

    @Test
    void createUser_shouldConvertAndSave() {
        UserDto dto = new UserDto();
        User user = new User();

        when(modelConverter.UserDto2ModelConvert(dto)).thenReturn(user);

        userService.createUser(dto, 42L, Role.USER);

        assertEquals(42L, user.getId());
        assertEquals(Role.USER, user.getRole());
        verify(userRepository).save(user);
    }

    @Test
    void updateUser_shouldUpdateFieldsAndSave() {
        Long userId = 1L;
        User existingUser = new User();
        existingUser.setId(userId);
        existingUser.setName("Old Name");
        existingUser.setContacts("old@example.com");
        existingUser.setAge(20);

        UserDto updateDto = new UserDto();
        updateDto.setName("New Name");
        updateDto.setContacts("new@example.com");
        updateDto.setAge(25);

        when(userRepository.findById(userId)).thenReturn(Optional.of(existingUser));

        userService.updateUserById(userId, updateDto);

        assertEquals("New Name", existingUser.getName());
        assertEquals("new@example.com", existingUser.getContacts());
        assertEquals(25, existingUser.getAge());

        verify(userRepository).save(existingUser);
    }

    @Test
    void updateUser_shouldNotUpdateEmptyFields() {
        Long userId = 1L;
        User existingUser = new User();
        existingUser.setId(userId);
        existingUser.setName("Old");
        existingUser.setContacts("old");
        existingUser.setAge(30);

        UserDto emptyDto = new UserDto(); // все поля null/0

        when(userRepository.findById(userId)).thenReturn(Optional.of(existingUser));

        userService.updateUserById(userId, emptyDto);

        assertEquals("Old", existingUser.getName());
        assertEquals("old", existingUser.getContacts());
        assertEquals(30, existingUser.getAge());
        verify(userRepository).save(existingUser);
    }

    @Test
    void updateUser_shouldThrowIfUserNotFound() {
        when(userRepository.findById(123L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () ->
                userService.updateUserById(123L, new UserDto()));
    }

    @Test
    void getUserById_shouldReturnIfExists() {
        User user = new User();
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        assertEquals(user, userService.getUserById(1L));
    }

    @Test
    void getUserById_shouldThrowIfNotExists() {
        when(userRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> userService.getUserById(1L));
    }
}
