package com.advancia.argel.dtos;


import com.advancia.argel.entities.RoleEnum;
import lombok.Data;

@Data
public class UserDto {
    private long id;
    private String username;
    private String password;
    private String firstName;
    private String lastName;
    private RoleEnum role;
    private boolean active;

}
