package com.taskmanager.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public class CategoryRequest {
    @NotBlank(message = "分类名称不能为空")
    private String name;

    private String color = "#6c5ce7";

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
}
