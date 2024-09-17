package com.advancia.argel.entities;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Collection;
import java.util.Collections;

@Data
@Entity
@Table(name = "Argel_Users")
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "id", nullable = false)
    private Long id;
    @Column(unique = true)
    private String username;
    private String password;
    private String firstName;
    private String lastName;
    @Enumerated(EnumType.STRING)
    private RoleEnum role;
    private boolean active = false;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Retourne les rôles sous forme de GrantedAuthority
        return Collections.singletonList(new SimpleGrantedAuthority(role.name()));
    }

}
