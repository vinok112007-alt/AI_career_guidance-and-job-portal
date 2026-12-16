-- =============================================================================
-- VLSI LearnHub - Complete MySQL Relational Schema (MySQL 8.0 / Workbench)
-- Database: vlsi_learnhub
-- =============================================================================

CREATE DATABASE IF NOT EXISTS vlsi_learnhub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE vlsi_learnhub;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS student_achievements;
DROP TABLE IF EXISTS achievements;
DROP TABLE IF EXISTS learning_resources;
DROP TABLE IF EXISTS quiz_attempts;
DROP TABLE IF EXISTS quiz_questions;
DROP TABLE IF EXISTS quizzes;
DROP TABLE IF EXISTS project_submissions;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS coding_submissions;
DROP TABLE IF EXISTS coding_problems;
DROP TABLE IF EXISTS student_progress;
DROP TABLE IF EXISTS lessons;
DROP TABLE IF EXISTS learning_modules;
DROP TABLE IF EXISTS student_profiles;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. Users
CREATE TABLE users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Student Profiles
CREATE TABLE student_profiles (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    college_name VARCHAR(180) DEFAULT 'Engineering Institute',
    department VARCHAR(120) DEFAULT 'Electronics & Communication (ECE)',
    semester TINYINT UNSIGNED NOT NULL DEFAULT 3,
    target_role VARCHAR(120) DEFAULT 'RTL Design Engineer',
    github_url VARCHAR(255) DEFAULT '',
    linkedin_url VARCHAR(255) DEFAULT '',
    bio TEXT,
    daily_goal_minutes INT UNSIGNED NOT NULL DEFAULT 45,
    streak_days INT UNSIGNED NOT NULL DEFAULT 1,
    last_active_date DATE NULL,
    weekly_activity_json JSON NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_profile_user (user_id),
    CONSTRAINT fk_profile_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Learning Modules (9 Core VLSI Modules)
CREATE TABLE learning_modules (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    module_number TINYINT UNSIGNED NOT NULL,
    slug VARCHAR(100) NOT NULL,
    title VARCHAR(150) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    semester_tag VARCHAR(50) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Beginner',
    estimated_hours DECIMAL(5,1) NOT NULL DEFAULT 6.0,
    icon_name VARCHAR(60) NOT NULL DEFAULT 'cpu',
    accent_color VARCHAR(30) NOT NULL DEFAULT 'cyan',
    overview TEXT NOT NULL,
    real_world_context TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_modules_slug (slug),
    UNIQUE KEY uq_modules_number (module_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Lessons (Subtopics inside each Core Module)
CREATE TABLE lessons (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    module_id INT UNSIGNED NOT NULL,
    lesson_order INT UNSIGNED NOT NULL,
    slug VARCHAR(120) NOT NULL,
    title VARCHAR(180) NOT NULL,
    summary VARCHAR(300) NOT NULL,
    detailed_notes LONGTEXT NOT NULL,
    real_world_example TEXT NOT NULL,
    diagram_type VARCHAR(80) NOT NULL DEFAULT 'logic_gate',
    practice_questions_json JSON NOT NULL,
    mcq_check_json JSON NOT NULL,
    resources_json JSON NOT NULL,
    estimated_minutes INT UNSIGNED NOT NULL DEFAULT 25,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_lessons_slug (slug),
    KEY idx_lessons_module_order (module_id, lesson_order),
    CONSTRAINT fk_lesson_module FOREIGN KEY (module_id) REFERENCES learning_modules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Student Progress (Lesson-level completion persisted in MySQL)
CREATE TABLE student_progress (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    module_id INT UNSIGNED NOT NULL,
    lesson_id BIGINT UNSIGNED NOT NULL,
    status ENUM('not_started', 'in_progress', 'completed') NOT NULL DEFAULT 'completed',
    time_spent_minutes INT UNSIGNED NOT NULL DEFAULT 20,
    completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_progress_user_lesson (user_id, lesson_id),
    KEY idx_progress_user_module (user_id, module_id),
    CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_progress_module FOREIGN KEY (module_id) REFERENCES learning_modules(id) ON DELETE CASCADE,
    CONSTRAINT fk_progress_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Coding Problems (Verilog HDL Coding Practice)
CREATE TABLE coding_problems (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug VARCHAR(120) NOT NULL,
    title VARCHAR(180) NOT NULL,
    topic VARCHAR(100) NOT NULL,
    difficulty ENUM('Easy', 'Medium', 'Hard') NOT NULL DEFAULT 'Easy',
    description LONGTEXT NOT NULL,
    module_signature VARCHAR(255) NOT NULL,
    sample_input TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    starter_code LONGTEXT NOT NULL,
    testbench_code LONGTEXT NOT NULL,
    hints_json JSON NOT NULL,
    test_cases_json JSON NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_coding_slug (slug),
    KEY idx_coding_diff_topic (difficulty, topic)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Coding Submissions
CREATE TABLE coding_submissions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    problem_id BIGINT UNSIGNED NOT NULL,
    code LONGTEXT NOT NULL,
    mode ENUM('run', 'submit') NOT NULL DEFAULT 'run',
    status ENUM('passed', 'failed', 'compile_error', 'timeout', 'simulator_missing') NOT NULL,
    simulator_used VARCHAR(80) NOT NULL DEFAULT 'iverilog',
    stdout_log LONGTEXT,
    stderr_log LONGTEXT,
    execution_ms INT UNSIGNED NOT NULL DEFAULT 0,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_sub_user_problem (user_id, problem_id, submitted_at),
    CONSTRAINT fk_csub_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_csub_problem FOREIGN KEY (problem_id) REFERENCES coding_problems(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Mini Projects (Beginner, Intermediate, Advanced)
CREATE TABLE projects (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug VARCHAR(120) NOT NULL,
    title VARCHAR(180) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Beginner',
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    objective TEXT NOT NULL,
    required_concepts_json JSON NOT NULL,
    diagram_type VARCHAR(80) NOT NULL DEFAULT 'alu',
    verilog_source LONGTEXT NOT NULL,
    testbench_source LONGTEXT NOT NULL,
    simulation_instructions TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_project_slug (slug),
    KEY idx_project_diff (difficulty)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Project Submissions
CREATE TABLE project_submissions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    project_id BIGINT UNSIGNED NOT NULL,
    github_url VARCHAR(300) NOT NULL,
    summary_notes TEXT,
    status ENUM('in_progress', 'completed') NOT NULL DEFAULT 'completed',
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_proj_sub_user (user_id, project_id),
    CONSTRAINT fk_psub_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_psub_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Quizzes
CREATE TABLE quizzes (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug VARCHAR(120) NOT NULL,
    title VARCHAR(180) NOT NULL,
    topic VARCHAR(100) NOT NULL,
    module_id INT UNSIGNED NULL,
    difficulty ENUM('Easy', 'Medium', 'Hard') NOT NULL DEFAULT 'Medium',
    time_limit_minutes INT UNSIGNED NOT NULL DEFAULT 15,
    description TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_quiz_slug (slug),
    KEY idx_quiz_module (module_id),
    CONSTRAINT fk_quiz_module FOREIGN KEY (module_id) REFERENCES learning_modules(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Quiz Questions
CREATE TABLE quiz_questions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    quiz_id BIGINT UNSIGNED NOT NULL,
    question_order INT UNSIGNED NOT NULL,
    question_text TEXT NOT NULL,
    options_json JSON NOT NULL,
    correct_index TINYINT UNSIGNED NOT NULL,
    explanation TEXT NOT NULL,
    PRIMARY KEY (id),
    KEY idx_qq_quiz_order (quiz_id, question_order),
    CONSTRAINT fk_qq_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Quiz Attempts
CREATE TABLE quiz_attempts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    quiz_id BIGINT UNSIGNED NOT NULL,
    score INT UNSIGNED NOT NULL,
    total_questions INT UNSIGNED NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    time_taken_seconds INT UNSIGNED NOT NULL DEFAULT 0,
    answers_json JSON NOT NULL,
    attempted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_qa_user_quiz (user_id, quiz_id, attempted_at),
    CONSTRAINT fk_qa_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_qa_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Achievements (Catalog) + Student Achievements (Earned Unlocks)
CREATE TABLE achievements (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    code VARCHAR(60) NOT NULL,
    title VARCHAR(120) NOT NULL,
    description VARCHAR(255) NOT NULL,
    icon_name VARCHAR(60) NOT NULL DEFAULT 'award',
    badge_color VARCHAR(30) NOT NULL DEFAULT 'cyan',
    criteria_type VARCHAR(50) NOT NULL,
    criteria_value INT UNSIGNED NOT NULL DEFAULT 1,
    PRIMARY KEY (id),
    UNIQUE KEY uq_achievement_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE student_achievements (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    achievement_id INT UNSIGNED NOT NULL,
    earned_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_student_ach (user_id, achievement_id),
    CONSTRAINT fk_sa_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_sa_achievement FOREIGN KEY (achievement_id) REFERENCES achievements(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Learning Resources
CREATE TABLE learning_resources (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    category ENUM(
        'NPTEL VLSI Courses',
        'Verilog Tutorials',
        'SystemVerilog Tutorials',
        'Digital Electronics Notes',
        'EDA Tool Tutorials',
        'Recommended Books',
        'YouTube Learning Resources',
        'Technical Documentation'
    ) NOT NULL,
    provider VARCHAR(120) NOT NULL,
    url VARCHAR(500) NOT NULL,
    description TEXT NOT NULL,
    level ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Beginner',
    resource_type VARCHAR(50) NOT NULL DEFAULT 'Course',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_res_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- Initial Sample Reference Seed Rows (Complete 9-module curriculum, 62 lessons,
-- 13 Verilog coding challenges, 14 projects, 6 quizzes, and resources are also
-- auto-seeded idempotently by backend/services/seed_data.py on server start)
-- =============================================================================
INSERT IGNORE INTO achievements (code, title, description, icon_name, badge_color, criteria_type, criteria_value) VALUES
('first_lesson', 'Silicon Spark', 'Completed your very first VLSI lesson', 'zap', 'cyan', 'lessons_completed', 1),
('module_master', 'RTL Foundation', 'Completed all lessons inside a core module', 'cpu', 'blue', 'modules_completed', 1),
('halfway_chip', 'Tape-Out Trainee', 'Completed 50% of the VLSI core curriculum', 'layers', 'purple', 'modules_completed', 5),
('first_verilog', 'HDL Coder', 'Solved your first Verilog coding challenge', 'code-2', 'emerald', 'problems_solved', 1),
('verilog_five', 'Testbench Architect', 'Solved 5 Verilog HDL coding problems', 'terminal', 'cyan', 'problems_solved', 5),
('first_project', 'Mini Silicon Builder', 'Submitted your first VLSI mini project', 'folder-git-2', 'amber', 'projects_completed', 1),
('quiz_ace', 'Timing Closure Ace', 'Scored 80% or above on a VLSI assessment quiz', 'award', 'purple', 'quiz_high_score', 80),
('streak_seven', 'Clock Cycle Consistency', 'Maintained a 7-day learning streak', 'flame', 'amber', 'streak_days', 7);

