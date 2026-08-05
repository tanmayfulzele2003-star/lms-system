package com.lms.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "lessons")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String lessonTitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String mediaUrl;

    private Integer lessonOrder;

    @ManyToOne
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;
}
