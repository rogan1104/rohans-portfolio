package com.rogun.backendportfolio.cron;

import com.rogun.backendportfolio.service.CodeforcesService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class CodeforcesCron {

    private final CodeforcesService codeforcesService;

    public CodeforcesCron(CodeforcesService codeforcesService) {
        this.codeforcesService = codeforcesService;
    }

    @Scheduled(cron = "0 0 0 ? * SUN")
    public void fetchRatingHistory() {
        System.out.println("⏰ Codeforces Cron triggered");
        codeforcesService.fetchAndStoreRatingHistory();
    }
}
