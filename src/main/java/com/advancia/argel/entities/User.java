package com.advancia.argel.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "Argel_Users")
public class User {

    @Id
    private Long id;
    private String username;
    private String password;

}
