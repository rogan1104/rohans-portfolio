package com.rogun.backendportfolio.cron;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class LeetCodeCron {

   @Scheduled(cron = "0 0 0 ? * WED")
public void fetchLeetCodeData() {
    System.out.println("⏰ LeetCode Cron triggered");
}
}
