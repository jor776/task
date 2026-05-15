package com.taskmanager.taskmanager.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class TagResponse {
    private Long id;
    private String name;
    private LocalDateTime createdAt;
}
