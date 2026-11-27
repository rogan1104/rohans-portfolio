package com.rogun.backendportfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "codechef_stats")
public class CodeChefStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;
    private String stars;
    private int globalRank;
    private int countryRank;
    private int fullySolved;
    private int partiallySolved;

    @Column(nullable = false)
    private LocalDateTime fetchedAt;

    @PrePersist
    protected void onCreate() {
        this.fetchedAt = LocalDateTime.now();
    }

    // -------- GETTERS --------

    public Long getId() { return id; }
    public int getRating() { return rating; }
    public String getStars() { return stars; }
    public int getGlobalRank() { return globalRank; }
    public int getCountryRank() { return countryRank; }
    public int getFullySolved() { return fullySolved; }
    public int getPartiallySolved() { return partiallySolved; }
    public LocalDateTime getFetchedAt() { return fetchedAt; }

    // -------- SETTERS --------

    public void setId(Long id) { this.id = id; }
    public void setRating(int rating) { this.rating = rating; }
    public void setStars(String stars) { this.stars = stars; }
    public void setGlobalRank(int globalRank) { this.globalRank = globalRank; }
    public void setCountryRank(int countryRank) { this.countryRank = countryRank; }
    public void setFullySolved(int fullySolved) { this.fullySolved = fullySolved; }
    public void setPartiallySolved(int partiallySolved) { this.partiallySolved = partiallySolved; }
}