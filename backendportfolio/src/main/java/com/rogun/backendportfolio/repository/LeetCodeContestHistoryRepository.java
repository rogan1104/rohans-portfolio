package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.LeetCodeContestHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeetCodeContestHistoryRepository
        extends JpaRepository<LeetCodeContestHistory, Long> {

    List<LeetCodeContestHistory> findAllByOrderByContestDateAsc();
}