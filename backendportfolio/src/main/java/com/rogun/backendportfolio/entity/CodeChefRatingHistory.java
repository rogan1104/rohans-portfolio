package com.rogun.backendportfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "codechef_rating_history")
public class CodeChefRatingHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;

    private String contestName;

    private LocalDateTime contestDate;

    private LocalDateTime fetchedAt;

    @PrePersist
    protected void onCreate() {
        this.fetchedAt = LocalDateTime.now();
    }

    // -------- GETTERS --------

    public Long getId() {
        return id;
    }

    public int getRating() {
        return rating;
    }

    public String getContestName() {
        return contestName;
    }

    public LocalDateTime getContestDate() {
        return contestDate;
    }

    public LocalDateTime getFetchedAt() {
        return fetchedAt;
    }

    // -------- SETTERS --------

    public void setRating(int rating) {
        this.rating = rating;
    }

    public void setContestName(String contestName) {
        this.contestName = contestName;
    }

    public void setContestDate(LocalDateTime contestDate) {
        this.contestDate = contestDate;
    }
}