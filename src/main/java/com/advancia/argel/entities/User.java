package com.advancia.argel.entities;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "Argel_Users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password;
    private String firstName;
    private String lastName;
    @Enumerated(EnumType.STRING)
    private RoleEnum role;

}
