package com.rogun.backendportfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "codeforces_rating_history")
public class CodeforcesRatingHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "contest_id", unique = true)
    private Long contestId;

    @Column(name = "contest_name")
    private String contestName;

    private Integer rating;

    @Column(name = "rating_change")
    private Integer ratingChange;

    @Column(name = "contest_time")
    private LocalDateTime contestTime;

    public Long getId() { return id; }

    public Long getContestId() { return contestId; }
    public void setContestId(Long contestId) { this.contestId = contestId; }

    public String getContestName() { return contestName; }
    public void setContestName(String contestName) { this.contestName = contestName; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public Integer getRatingChange() { return ratingChange; }
    public void setRatingChange(Integer ratingChange) { this.ratingChange = ratingChange; }

    public LocalDateTime getContestTime() { return contestTime; }
    public void setContestTime(LocalDateTime contestTime) { this.contestTime = contestTime; }
}