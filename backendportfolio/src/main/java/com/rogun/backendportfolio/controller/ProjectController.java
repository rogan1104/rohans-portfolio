package com.rogun.backendportfolio.controller;

import com.rogun.backendportfolio.entity.Project;
import com.rogun.backendportfolio.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin
public class ProjectController {

    private final ProjectRepository projectRepository;

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return projectRepository.findAll();
    }
}