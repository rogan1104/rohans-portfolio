package com.rogun.backendportfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "leetcode_stats")
public class LeetCodeStats {
private Integer globalRanking;
public Integer getGlobalRanking() {
    return globalRanking;
}

public void setGlobalRanking(Integer globalRanking) {
    this.globalRanking = globalRanking;
}
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "total_solved")
    private int totalSolved;

    @Column(name = "easy_solved")
    private int easySolved;

    @Column(name = "medium_solved")
    private int mediumSolved;

    @Column(name = "hard_solved")
    private int hardSolved;

    @Column(name = "contest_rating")
    private Double contestRating;

    @Column(name = "attended_contests_count")
    private Integer attendedContestsCount;

    @Column(name = "fetched_at")
    private LocalDateTime fetchedAt;

    public LeetCodeStats() {}

    public Long getId() {
        return id;
    }

    public int getTotalSolved() {
        return totalSolved;
    }

    public void setTotalSolved(int totalSolved) {
        this.totalSolved = totalSolved;
    }

    public int getEasySolved() {
        return easySolved;
    }

    public void setEasySolved(int easySolved) {
        this.easySolved = easySolved;
    }

    public int getMediumSolved() {
        return mediumSolved;
    }

    public void setMediumSolved(int mediumSolved) {
        this.mediumSolved = mediumSolved;
    }

    public int getHardSolved() {
        return hardSolved;
    }

    public void setHardSolved(int hardSolved) {
        this.hardSolved = hardSolved;
    }

    public Double getContestRating() {
        return contestRating;
    }

    public void setContestRating(Double contestRating) {
        this.contestRating = contestRating;
    }

    public Integer getAttendedContestsCount() {
        return attendedContestsCount;
    }

    public void setAttendedContestsCount(Integer attendedContestsCount) {
        this.attendedContestsCount = attendedContestsCount;
    }

    public LocalDateTime getFetchedAt() {
        return fetchedAt;
    }

    public void setFetchedAt(LocalDateTime fetchedAt) {
        this.fetchedAt = fetchedAt;
    }
}