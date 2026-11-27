package com.rogun.backendportfolio.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.rogun.backendportfolio.entity.CodeforcesRatingHistory;
import com.rogun.backendportfolio.repository.CodeforcesRatingHistoryRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
public class CodeforcesService {

    private final CodeforcesRatingHistoryRepository repository;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${codeforces.handle:rohakou11}")
    private String codeforcesHandle;

    public CodeforcesService(CodeforcesRatingHistoryRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void fetchAndStoreRatingHistory() {
        String url = "https://codeforces.com/api/user.rating?handle=" + codeforcesHandle;
        ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);

        if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
            return;
        }

        try {
            JsonNode root = objectMapper.readTree(response.getBody());

            if (root == null || !root.has("status") || !"OK".equals(root.get("status").asText())) {
                return;
            }

            JsonNode results = root.get("result");

            if (results == null || !results.isArray()) {
                return;
            }

            for (JsonNode node : results) {
                if (node.get("contestId") == null) {
                    continue;
                }

                // Use Long consistently (matches repository method)
                Long contestId = node.get("contestId").asLong();
                if (repository.existsByContestId(contestId)) {
                    continue;
                }

                String contestName = node.get("contestName").asText();
                int newRating = node.get("newRating").asInt();
                int oldRating = node.get("oldRating").asInt();
                int ratingChange = newRating - oldRating;

                long seconds = node.get("ratingUpdateTimeSeconds").asLong();

                LocalDateTime contestTime = LocalDateTime.ofInstant(
                    Instant.ofEpochSecond(seconds),
                    ZoneOffset.UTC
                );

                CodeforcesRatingHistory history = new CodeforcesRatingHistory();
                history.setContestId(contestId);
                history.setContestName(contestName);
                history.setRating(newRating);
                history.setRatingChange(ratingChange);
                history.setContestTime(contestTime);

                repository.save(history);
            }
        } catch (Exception e) {
            System.err.println("Error parsing Codeforces response: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
