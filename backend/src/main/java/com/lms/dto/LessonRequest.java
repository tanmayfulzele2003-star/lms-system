package com.lms.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LessonRequest {
    @NotBlank
    private String lessonTitle;

    private String description;
    private Integer lessonOrder;
}
