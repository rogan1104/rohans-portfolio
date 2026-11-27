package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.CodeChefStats;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List; // ✅ THIS WAS MISSING

public interface CodeChefRepository extends JpaRepository<CodeChefStats, Long> {

    CodeChefStats findTopByOrderByFetchedAtDesc();

    List<CodeChefStats> findAllByOrderByFetchedAtAsc();
}