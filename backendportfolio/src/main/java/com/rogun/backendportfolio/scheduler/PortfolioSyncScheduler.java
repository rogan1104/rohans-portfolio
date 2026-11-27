package com.rogun.backendportfolio.scheduler;

import com.rogun.backendportfolio.entity.Project;
import com.rogun.backendportfolio.repository.ProjectRepository;
import com.rogun.backendportfolio.service.GithubService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class PortfolioSyncScheduler {

    private final GithubService githubService;
    private final ProjectRepository projectRepository;

    // runs every 10 minutes
    @Scheduled(fixedRate = 600000)
    public void syncPortfolioProjects() {

        List<Map<String, Object>> repos =
                githubService.getRepositories();

        for (Map<String, Object> repo : repos) {

            System.out.println("Repo: " + repo.get("name"));
            System.out.println("Topics: " + repo.get("topics"));

            List<String> topics =
                    (List<String>) repo.get("topics");

            // ✅ process only portfolio repos
            if (topics != null &&
                    topics.stream()
                            .map(String::toLowerCase)
                            .anyMatch(t -> t.equals("portfolio"))) {

                // ---------- CATEGORY ----------
                String category = "main";

                if (topics.stream()
                        .map(String::toLowerCase)
                        .anyMatch(t -> t.equals("mini"))) {

                    category = "mini";

                } else if (topics.stream()
                        .map(String::toLowerCase)
                        .anyMatch(t -> t.equals("collab"))) {

                    category = "collab";
                }

                Long githubId =
                        ((Number) repo.get("id")).longValue();

                // ✅ INSERT OR UPDATE
                Project project =
                        projectRepository
                                .findById(githubId)
                                .orElse(new Project());

                project.setGithubId(githubId);
                project.setName((String) repo.get("name"));
                project.setDescription(
                        (String) repo.get("description"));
                project.setRepoUrl(
                        (String) repo.get("html_url"));
                project.setHomepage(
                        (String) repo.get("homepage"));
                project.setCategory(category);

                projectRepository.save(project);
            }
        }
    }
}