package com.taskmanager.taskmanager.dto;

import com.taskmanager.taskmanager.entity.Task;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class TaskRequest {
    @NotBlank(message = "标题不能为空")
    private String title;

    private String description;

    private Task.Priority priority = Task.Priority.MEDIUM;

    private String category;

    @NotNull(message = "截止日期不能为空")
    private LocalDate dueDate;

    private List<Long> tagIds;
}
