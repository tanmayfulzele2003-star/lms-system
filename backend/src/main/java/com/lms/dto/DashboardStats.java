package com.lms.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardStats {
    private long totalUsers;
    private long totalCourses;
    private long totalEnrollments;
    private long pendingCourses;
}
