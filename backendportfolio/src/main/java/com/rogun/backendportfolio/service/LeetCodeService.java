package com.rogun.backendportfolio.service;

import com.rogun.backendportfolio.entity.LeetCodeStats;
import com.rogun.backendportfolio.repository.LeetCodeRepository;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
@SuppressWarnings("unchecked")
public class LeetCodeService {

    private final LeetCodeRepository repository;
    private final RestTemplate restTemplate;

    private static final String URL = "https://leetcode.com/graphql";

    public LeetCodeService(LeetCodeRepository repository) {
        this.repository = repository;
        this.restTemplate = new RestTemplate();
    }

    public void fetchAndStore(String username) {

        if (username == null || username.trim().isEmpty()) {
            return;
        }

        // ✅ Updated GraphQL Query (WORKING)
        String query = """
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
            profile {
              ranking
            }
          }
        }
        """;

        Map<String, Object> variables = Map.of(
                "username", username.trim()
        );

        Map<String, Object> body = Map.of(
                "query", query,
                "variables", variables
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(body, headers);

        try {
            ResponseEntity<Map> response =
                    restTemplate.postForEntity(URL, request, Map.class);

            if (response.getStatusCode() != HttpStatus.OK
                    || response.getBody() == null) {
                return;
            }

            Map data = (Map) response.getBody().get("data");
            if (data == null) return;

            Map matchedUser = (Map) data.get("matchedUser");
            if (matchedUser == null) return;

            // ================= SOLVED STATS =================
            int easy = 0, medium = 0, hard = 0, total = 0;

            Map submitStats = (Map) matchedUser.get("submitStats");
            if (submitStats != null) {
                List<Map> stats =
                        (List<Map>) submitStats.get("acSubmissionNum");

                if (stats != null) {
                    for (Map s : stats) {
                        String diff = (String) s.get("difficulty");
                        Number countNum = (Number) s.get("count");

                        if (countNum == null) continue;

                        int count = countNum.intValue();

                        switch (diff != null ? diff : "") {
                            case "Easy" -> easy = count;
                            case "Medium" -> medium = count;
                            case "Hard" -> hard = count;
                            case "All" -> total = count;
                        }
                    }
                }
            }

            // ================= RANKING =================
            Integer ranking = null;
            Map profile = (Map) matchedUser.get("profile");

            if (profile != null) {
                Number rankNum = (Number) profile.get("ranking");
                if (rankNum != null) {
                    ranking = rankNum.intValue();
                }
            }

            // ================= SAVE TO DB =================
            LeetCodeStats entity = new LeetCodeStats();
            entity.setEasySolved(easy);
            entity.setMediumSolved(medium);
            entity.setHardSolved(hard);
            entity.setTotalSolved(total);
            entity.setGlobalRanking(ranking); // make sure entity has this field
            entity.setFetchedAt(LocalDateTime.now());

            repository.save(entity);

        } catch (Exception e) {
            System.out.println("Error fetching LeetCode data: " + e.getMessage());
        }
    }

    public LeetCodeStats getLatest() {
        return repository
                .findTopByOrderByFetchedAtDesc()
                .orElse(null);
    }
    // ⏰ Runs every Tuesday at 12:00 AM
@Scheduled(cron = "0 0 0 ? * TUE")
public void autoUpdateLeetCode() {
    System.out.println("⏰ LeetCode Cron Triggered");
    fetchAndStore("rohankoundinya11");
}
}