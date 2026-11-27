package com.rogun.backendportfolio.controller;

import com.rogun.backendportfolio.entity.CodeChefRatingHistory;
import com.rogun.backendportfolio.entity.CodeChefStats;
import com.rogun.backendportfolio.repository.CodeChefRepository;
import com.rogun.backendportfolio.repository.CodeChefRatingHistoryRepository;
import com.rogun.backendportfolio.service.CodeChefService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/codechef")
@CrossOrigin(origins = {
        "http://localhost:8080",
        "https://rohans-portfolio-4tro.onrender.com"
})
public class CodeChefController {

    private final CodeChefRepository repository;
    private final CodeChefRatingHistoryRepository historyRepository;
    private final CodeChefService service;

    // ✅ ONE constructor only
    public CodeChefController(
            CodeChefRepository repository,
            CodeChefRatingHistoryRepository historyRepository,
            CodeChefService service
    ) {
        this.repository = repository;
        this.historyRepository = historyRepository;
        this.service = service;
    }

    // 🔹 Latest stats
    @GetMapping("/latest")
    public CodeChefStats getLatestStats() {
        return repository.findTopByOrderByFetchedAtDesc();
    }

    // 🔹 Rating history (for graph)
    @GetMapping("/history")
    public List<CodeChefRatingHistory> getHistory() {
        return historyRepository.findAllByOrderByContestDateAsc();
    }

    // 🔥 Manual refresh trigger
    @GetMapping("/refresh")
    public String refreshNow() {
        service.fetchAndStoreCodeChefData();
        return "Updated";
    }
}