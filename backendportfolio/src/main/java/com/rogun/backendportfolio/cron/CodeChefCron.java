package com.rogun.backendportfolio.cron;

import com.rogun.backendportfolio.service.CodeChefService;
import jakarta.annotation.PostConstruct;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class CodeChefCron {

    private final CodeChefService service;

    public CodeChefCron(CodeChefService service) {
        this.service = service;
    }

    @PostConstruct
    public void init() {
        System.out.println("✅ CodeChef Cron Loaded");
    }

    @Scheduled(cron = "0 0 */6 * * *")
    public void autoRefresh() {
        System.out.println("⏰ CodeChef triggered");
        service.fetchAndStoreCodeChefData();
        System.out.println("🔥 CodeChef auto-updated");
    }
}