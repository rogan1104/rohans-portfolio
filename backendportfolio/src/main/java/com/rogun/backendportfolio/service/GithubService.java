package com.rogun.backendportfolio.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;


@Service
public class GithubService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${github.token:}")
    private String githubToken;

    public List<Map<String, Object>> getRepositories() {

        String url =
                "https://api.github.com/users/rogan1104/repos";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Accept",
                "application/vnd.github.mercy-preview+json");

        if (githubToken != null && !githubToken.isBlank()) {
            headers.setBearerAuth(githubToken.trim());
        }

        HttpEntity<String> entity =
                new HttpEntity<>(headers);

        ResponseEntity<List> response =
                restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        entity,
                        List.class
                );

        return response.getBody();
    }
}
