package com.rogun.backendportfolio.controller;

import com.rogun.backendportfolio.entity.CodeforcesRatingHistory;
import com.rogun.backendportfolio.repository.CodeforcesRatingHistoryRepository;
import com.rogun.backendportfolio.service.CodeforcesService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/codeforces")
@CrossOrigin(origins = {
        "http://localhost:8080",
        "https://rohans-portfolio-4tro.onrender.com"
})
public class CodeforcesController {

    private final CodeforcesRatingHistoryRepository repository;
    private final CodeforcesService codeforcesService;

    public CodeforcesController(
            CodeforcesRatingHistoryRepository repository,
            CodeforcesService codeforcesService
    ) {
        this.repository = repository;
        this.codeforcesService = codeforcesService;
    }

    @GetMapping("/rating-history")
    public List<CodeforcesRatingHistory> getRatingHistory() {
        return repository.findAllByOrderByContestTimeAsc();
    }

    @GetMapping("/fetch-now")
    public String fetchNow() {
        codeforcesService.fetchAndStoreRatingHistory();
        return "Fetched Codeforces rating history";
    }
}