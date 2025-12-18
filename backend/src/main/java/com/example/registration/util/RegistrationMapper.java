package com.example.registration.util;

import com.example.registration.dto.RegistrationDTO;
import com.example.registration.entity.Registration;
import org.springframework.stereotype.Component;

@Component
public class RegistrationMapper {

    public RegistrationDTO toDto(Registration r) {
        if (r == null) return null;
        RegistrationDTO dto = new RegistrationDTO();
        dto.setId(r.getId());
        dto.setName(r.getName());
        dto.setSurname(r.getSurname());
        dto.setAge(r.getAge());
        dto.setDateOfBirth(r.getDateOfBirth());
        dto.setCountry(r.getCountry());
        return dto;
    }

    public Registration toEntity(RegistrationDTO dto) {
        if (dto == null) return null;
        Registration r = new Registration();
        r.setName(dto.getName());
        r.setSurname(dto.getSurname());
        r.setAge(dto.getAge());
        r.setDateOfBirth(dto.getDateOfBirth());
        r.setCountry(dto.getCountry());
        return r;
    }
}