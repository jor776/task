package com.taskmanager.taskmanager.repository;

import com.taskmanager.taskmanager.entity.Tag;
import com.taskmanager.taskmanager.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByStatus(Task.Status status);

    List<Task> findByPriority(Task.Priority priority);

    List<Task> findByCategory(String category);

    List<Task> findByDueDateBefore(LocalDate date);

    List<Task> findByDueDateAfter(LocalDate date);

    List<Task> findByDueDateBetween(LocalDate start, LocalDate end);

    @Query("SELECT t FROM Task t WHERE " +
           "(:status IS NULL OR t.status = :status) AND " +
           "(:priority IS NULL OR t.priority = :priority) AND " +
           "(:category IS NULL OR t.category = :category) AND " +
           "(:keyword IS NULL OR t.title LIKE %:keyword% OR t.description LIKE %:keyword%)")
    List<Task> searchTasks(
        @Param("status") Task.Status status,
        @Param("priority") Task.Priority priority,
        @Param("category") String category,
        @Param("keyword") String keyword
    );

    List<Task> findByTagsContaining(Tag tag);
}
