package com.example.FinalProject.services;

import com.example.FinalProject.entity.ModelConverter;
import com.example.FinalProject.entity.dto.UserDto;
import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.entity.model.User;
import com.example.FinalProject.exception.ResourceNotFoundException;
import com.example.FinalProject.services.interfaces.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final ModelConverter modelConverter;

    public void createUser(UserDto userDto, Long userId, Role role) {
        User user = modelConverter.UserDto2ModelConvert(userDto);
        user.setId(userId);
        user.setRole(role);
        userRepository.save(user);
    }

    public void updateUserById(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Пользователь с ID " + id + " не найден"));

        if (userDto.getName() != null && !userDto.getName().isBlank()) {
            user.setName(userDto.getName());
        }

        if (userDto.getContacts() != null && !userDto.getContacts().isBlank()) {
            user.setContacts(userDto.getContacts());
        }

        if (userDto.getAge() > 0) { // Предполагаем, что возраст должен быть положительным
            user.setAge(userDto.getAge());
        }

        userRepository.save(user);
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Пользователь с ID " + id + " не найден"));
    }
}
