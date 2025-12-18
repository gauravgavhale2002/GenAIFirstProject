package com.example.registration.service.impl;

import com.example.registration.dto.RegistrationDTO;
import com.example.registration.entity.Registration;
import com.example.registration.exception.ResourceNotFoundException;
import com.example.registration.repository.RegistrationRepository;
import com.example.registration.service.RegistrationService;
import com.example.registration.util.RegistrationMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class RegistrationServiceImpl implements RegistrationService {

    private final RegistrationRepository repository;
    private final RegistrationMapper mapper;

    @Autowired
    public RegistrationServiceImpl(RegistrationRepository repository, RegistrationMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public RegistrationDTO create(RegistrationDTO dto) {
        Registration entity = mapper.toEntity(dto);
        Registration saved = repository.save(entity);
        return mapper.toDto(saved);
    }

    @Override
    public Page<RegistrationDTO> findAll(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDto);
    }

    @Override
    public RegistrationDTO findById(Long id) {
        Registration r = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id " + id));
        return mapper.toDto(r);
    }

    @Override
    public RegistrationDTO update(Long id, RegistrationDTO dto) {
        Registration existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id " + id));
        existing.setName(dto.getName());
        existing.setSurname(dto.getSurname());
        existing.setAge(dto.getAge());
        existing.setDateOfBirth(dto.getDateOfBirth());
        existing.setCountry(dto.getCountry());
        Registration updated = repository.save(existing);
        return mapper.toDto(updated);
    }

    @Override
    public void delete(Long id) {
        Registration existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id " + id));
        repository.delete(existing);
    }

    @Override
    public Page<RegistrationDTO> search(String q, Pageable pageable) {
        return repository.searchByNameOrCountry(q, pageable).map(mapper::toDto);
    }
}
