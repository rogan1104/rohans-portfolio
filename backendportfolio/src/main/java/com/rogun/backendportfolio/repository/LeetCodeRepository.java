package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.LeetCodeStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LeetCodeRepository
        extends JpaRepository<LeetCodeStats, Long> {

    Optional<LeetCodeStats> findTopByOrderByFetchedAtDesc();
}