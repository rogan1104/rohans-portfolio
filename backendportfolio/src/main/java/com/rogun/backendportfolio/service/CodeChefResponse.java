package com.rogun.backendportfolio.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CodeChefResponse {

    private String username;
    private int rating;
    private String stars;  // 🔥 Added this
    private int globalRank;
    private int countryRank;
    private int fullySolved;
    private int partiallySolved;

    public CodeChefResponse() {
    }

    // Getters & Setters

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public String getStars() {   // 🔥 Added getter
        return stars;
    }

    public void setStars(String stars) {   // 🔥 Added setter
        this.stars = stars;
    }

    public int getGlobalRank() {
        return globalRank;
    }

    public void setGlobalRank(int globalRank) {
        this.globalRank = globalRank;
    }

    public int getCountryRank() {
        return countryRank;
    }

    public void setCountryRank(int countryRank) {
        this.countryRank = countryRank;
    }

    public int getFullySolved() {
        return fullySolved;
    }

    public void setFullySolved(int fullySolved) {
        this.fullySolved = fullySolved;
    }

    public int getPartiallySolved() {
        return partiallySolved;
    }

    public void setPartiallySolved(int partiallySolved) {
        this.partiallySolved = partiallySolved;
    }
}