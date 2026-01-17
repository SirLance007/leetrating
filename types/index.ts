// User Types
export interface User {
    id: number;
    name: string;
    email: string;
    leetcode_username?: string;
    created_at: Date;
}

export interface UserWithPassword extends User {
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    leetcode_username?: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    user: User;
    token: string;
}

// Problem Types
export interface Problem {
    id: number;
    name: string;
    clist_rating: number | null;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    tags: string[];
    leetcode_url: string;
    last_updated: Date;
}

export interface ProblemFilters {
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    minRating?: number;
    maxRating?: number;
    limit?: number;
    offset?: number;
}

// Session Types
export type SessionType = 'practice' | 'contest' | 'ladder';
export type SessionStatus = 'ongoing' | 'completed' | 'abandoned';
export type SessionRank = 'S' | 'A' | 'B' | 'C' | 'D';

export interface Session {
    id: number;
    user_id: number;
    session_type: SessionType;
    level_attempted: number;
    theme: string;
    started_at: Date;
    completed_at?: Date;
    time_limit?: number;
    time_elapsed?: number;
    status: SessionStatus;
    score: number;
    total_problems: number;
    rank?: SessionRank;
}

export interface CreateSessionData {
    session_type: SessionType;
    theme: string;
    level_attempted: number;
    problem_ids: number[];
    time_limit?: number;
}

export interface SessionProblem {
    id: number;
    session_id: number;
    problem_id: number;
    position: number;
    target_rating?: number;
    solved: boolean;
    solved_at?: Date;
    attempts: number;
    time_taken?: number;
    hints_used: number;
}

export interface SessionWithProblems extends Session {
    problems: (SessionProblem & Problem)[];
}

export interface SolveProblemData {
    problem_id: number;
    solved: boolean;
    time_taken?: number;
}

// API Response Types
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    success: boolean;
    count: number;
    data: T[];
    total?: number;
}

// JWT Payload
export interface JwtPayload {
    id: number;
    iat?: number;
    exp?: number;
}