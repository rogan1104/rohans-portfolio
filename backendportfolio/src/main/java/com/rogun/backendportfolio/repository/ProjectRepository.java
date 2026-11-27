package com.rogun.backendportfolio.repository;

import com.rogun.backendportfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository
        extends JpaRepository<Project, Long> {
                    boolean existsByGithubId(Long githubId);

}