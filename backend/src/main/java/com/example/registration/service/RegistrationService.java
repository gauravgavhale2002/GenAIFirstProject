package com.example.registration.service;

import com.example.registration.dto.RegistrationDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface RegistrationService {
    RegistrationDTO create(RegistrationDTO dto);
    Page<RegistrationDTO> findAll(Pageable pageable);
    RegistrationDTO findById(Long id);
    RegistrationDTO update(Long id, RegistrationDTO dto);
    void delete(Long id);
    Page<RegistrationDTO> search(String q, Pageable pageable);
}
