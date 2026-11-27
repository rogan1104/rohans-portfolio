package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.CodeChefRatingHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CodeChefRatingHistoryRepository 
        extends JpaRepository<CodeChefRatingHistory, Long> {

    List<CodeChefRatingHistory> findAllByOrderByContestDateAsc();

    Optional<CodeChefRatingHistory> 
        findTopByOrderByContestDateDesc();
}