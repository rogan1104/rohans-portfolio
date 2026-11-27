package com.rogun.backendportfolio.cron;

import com.rogun.backendportfolio.service.CodeforcesService;
import com.rogun.backendportfolio.service.CodeChefService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class CodeforcesCron {

    private final CodeforcesService codeforcesService;
    private final CodeChefService codeChefService;

    public CodeforcesCron(CodeforcesService codeforcesService,
                          CodeChefService codeChefService) {
        this.codeforcesService = codeforcesService;
        this.codeChefService = codeChefService;
    }

    @Scheduled(cron = "0 0 0 ? * SUN")
public void fetchRatingHistory() {
    System.out.println("⏰ Codeforces Cron triggered");
    codeforcesService.fetchAndStoreRatingHistory();
}

    @Scheduled(cron = "0 0 */6 * * *")
    public void fetchCodeChef() {
        System.out.println("⏰ CodeChef Cron triggered");
        codeChefService.fetchAndStoreCodeChefData();
    }
}