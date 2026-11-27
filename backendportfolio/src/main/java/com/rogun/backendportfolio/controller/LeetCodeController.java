package com.rogun.backendportfolio.controller;

import com.rogun.backendportfolio.entity.LeetCodeContestHistory;
import com.rogun.backendportfolio.entity.LeetCodeStats;
import com.rogun.backendportfolio.repository.LeetCodeContestHistoryRepository;
import com.rogun.backendportfolio.service.LeetCodeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leetcode")
@CrossOrigin
public class LeetCodeController {

    private final LeetCodeService service;
    private final LeetCodeContestHistoryRepository contestHistoryRepository;

    public LeetCodeController(
            LeetCodeService service,
            LeetCodeContestHistoryRepository contestHistoryRepository
    ) {
        this.service = service;
        this.contestHistoryRepository = contestHistoryRepository;
    }

    @GetMapping("/refresh")
    public String refresh() {
        service.fetchAndStore("rohankoundinya11");
        return "LeetCode data refreshed";
    }

    @GetMapping("/latest")
    public LeetCodeStats latest() {
        return service.getLatest();
    }

    @GetMapping("/contest-history")
    public List<LeetCodeContestHistory> history() {
        return contestHistoryRepository.findAllByOrderByContestDateAsc();
    }
    @GetMapping
public LeetCodeStats getDefault() {
    return service.getLatest();
}
}