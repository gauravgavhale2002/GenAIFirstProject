package com.example.registration;

import com.example.registration.entity.Registration;
import com.example.registration.repository.RegistrationRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;

@SpringBootApplication
public class RegistrationServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(RegistrationServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(RegistrationRepository repository) {
        return args -> {
            repository.save(new Registration("John","Doe",30, LocalDate.of(1995,1,1), "USA"));
            repository.save(new Registration("Jane","Doe",28, LocalDate.of(1997,2,2), "UK"));
            repository.save(new Registration("Akira","Kurosawa",65, LocalDate.of(1960,3,3), "Japan"));
        };
    }
}