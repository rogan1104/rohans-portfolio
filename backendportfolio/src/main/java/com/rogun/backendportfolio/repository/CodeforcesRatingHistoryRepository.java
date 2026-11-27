package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.CodeforcesRatingHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;


@Repository
public interface CodeforcesRatingHistoryRepository
extends JpaRepository<CodeforcesRatingHistory, Long> {
    
    boolean existsByContestId(Long contestId);
    List<CodeforcesRatingHistory> findAllByOrderByContestTimeAsc();
}