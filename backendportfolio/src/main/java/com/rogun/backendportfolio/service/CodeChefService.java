package com.rogun.backendportfolio.service;

import com.rogun.backendportfolio.entity.CodeChefStats;
import com.rogun.backendportfolio.entity.CodeChefRatingHistory;
import com.rogun.backendportfolio.repository.CodeChefRepository;
import com.rogun.backendportfolio.repository.CodeChefRatingHistoryRepository;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class CodeChefService {

    private final CodeChefRepository repository;
    private final CodeChefRatingHistoryRepository historyRepository;

    public CodeChefService(
            CodeChefRepository repository,
            CodeChefRatingHistoryRepository historyRepository
    ) {
        this.repository = repository;
        this.historyRepository = historyRepository;
    }

    // ==============================
    // FETCH & STORE DATA
    // ==============================
    public void fetchAndStoreCodeChefData() {

        try {
            String username = "rohanko_11";
            String url = "https://www.codechef.com/users/" + username;

            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0")
                    .get();

            // -------- Rating --------
            Element ratingElement = doc.selectFirst(".rating-number");
            int rating = ratingElement != null
                    ? Integer.parseInt(ratingElement.text().trim())
                    : 0;

            // -------- Stars --------
            Element starElement = doc.selectFirst(".rating");
            String stars = starElement != null
                    ? starElement.text().trim()
                    : "";

            // -------- Fully Solved --------
            Element solvedElement =
                    doc.selectFirst("section.problem-solved h3");

            int solved = 0;

            if (solvedElement != null) {
                String solvedText =
                        solvedElement.text().replaceAll("[^0-9]", "");
                if (!solvedText.isEmpty()) {
                    solved = Integer.parseInt(solvedText);
                }
            }

            // -------- Save Stats --------
            CodeChefStats latest =
                    repository.findTopByOrderByFetchedAtDesc();

            if (latest == null ||
                    latest.getRating() != rating) {

                CodeChefStats stats = new CodeChefStats();
                stats.setRating(rating);
                stats.setStars(stars);
                stats.setFullySolved(solved);
                stats.setGlobalRank(0);
                stats.setCountryRank(0);
                stats.setPartiallySolved(0);

                repository.save(stats);
            }

            // -------- Update History --------
            updateRatingHistory(rating);

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to fetch CodeChef data");
        }
    }

    // ==============================
    // SAVE RATING HISTORY
    // ==============================
    public void updateRatingHistory(int currentRating) {

        Optional<CodeChefRatingHistory> last =
                historyRepository.findTopByOrderByContestDateDesc();

        if (last.isPresent() &&
                last.get().getRating() == currentRating) {
            return; // no change → skip
        }

        CodeChefRatingHistory entry =
                new CodeChefRatingHistory();

        entry.setRating(currentRating);
        entry.setContestName("Weekly Update");
        entry.setContestDate(LocalDateTime.now());

        historyRepository.save(entry);
    }

    // ==============================
    // CRON — Every Friday 11 PM
    // ==============================
    @Scheduled(cron = "0 0 23 ? * FRI")
    public void autoUpdateEveryFriday() {
        fetchAndStoreCodeChefData();
    }
}