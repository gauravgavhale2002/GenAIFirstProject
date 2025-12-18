package com.example.registration.repository;

import com.example.registration.entity.Registration;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    @Query("SELECT r FROM Registration r WHERE lower(r.name) LIKE lower(concat('%', :q, '%')) " +
            "OR lower(r.country) LIKE lower(concat('%', :q, '%'))")
    Page<Registration> searchByNameOrCountry(@Param("q") String q, Pageable pageable);

}
