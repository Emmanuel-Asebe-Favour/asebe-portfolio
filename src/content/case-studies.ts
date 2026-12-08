import type { ApprovedImage } from "@/content/media";
import type { FeaturedProjectId } from "@/content/projects";

export const caseStudyTopics = [
  ["problem", "Problem statement"],
  ["solution", "Proposed solution"],
  ["architecture", "System architecture"],
  ["decisions", "Engineering decisions"],
  ["challenges", "Technical challenges"],
  ["contributions", "My contributions"],
  ["lessons", "Lessons learned"],
] as const;

type CaseStudyTopic = (typeof caseStudyTopics)[number][0];

interface ProjectScreenshot extends ApprovedImage {
  readonly caption?: string;
}

interface CaseStudy {
  readonly summary: string;
  readonly status?: string;
  readonly sections: Readonly<Partial<Record<CaseStudyTopic, readonly string[]>>>;
  readonly sources?: readonly { label: string; href: `https://github.com/${string}` }[];
  readonly screenshots?: readonly ProjectScreenshot[];
  readonly demo?: `https://${string}`;
}

export const caseStudies: Readonly<Record<FeaturedProjectId, CaseStudy>> = {
  "asebe-ai-agent": {
    summary: "Designing a creator publishing workflow that can recover from interruptions and report uncertain outcomes honestly.",
    sections: {
      problem: [
        "Publishing the same content across platforms takes repeated preparation. Each platform has different validation rules and may provide a different kind of confirmation.",
        "A timeout can leave the publisher unable to tell whether the destination accepted the request. Retrying at that point could create a duplicate post.",
      ],
      solution: [
        "Give creators one workflow to prepare and validate content, publish or schedule it, and inspect the outcome per destination.",
        "Record an attempt before dispatch. Verify the outcome when the platform provides evidence. Escalate an unresolved outcome for review so a creator can decide how to proceed.",
      ],
      architecture: [
        "The repository separates its Next.js and TypeScript frontend scaffold from a Python and FastAPI application. A generated API contract describes the boundary between them.",
        "Publishing orchestration coordinates the domain rules, destination adapters, and persistence. The project uses PostgreSQL and Alembic migrations for database schema changes. Supabase is part of the specified database stack.",
        "Publishing attempts and transition history provide the context needed to recover interrupted work and trace how a status was reached.",
      ],
      decisions: [
        "Represent uncertainty as a publishing state in its own right. A later verification can resolve that state when the destination provides evidence.",
        "Keep verification separate from dispatch. Checking an existing result should never create another post.",
        "Record verification and recovery transitions in an append-only audit log so a later status change preserves the events that led to it.",
      ],
      challenges: [
        "An interruption can happen after a platform accepts the request and before the application saves the result. Recovery must account for the existing attempt before considering another action.",
        "Platform adapters differ in the evidence they can return. State-machine and recovery tests can cover ambiguous paths without claiming that every live integration is available.",
      ],
      contributions: [
        "I worked on publishing orchestration and interrupted-publish recovery, read-only verification, and audit logging for verification and recovery transitions.",
        "I contributed to the application structure, persistence layer, and Alembic migration setup.",
      ],
      lessons: [
        "A data model needs a way to represent what the system knows. Treating uncertain results as failures makes retries harder to reason about.",
        "Recovery and verification are easier to test when domain rules are separate from route handlers and external adapters.",
      ],
    },
    sources: [
      { label: "Architecture and reliability notes", href: "https://github.com/Emmanuel-Asebe-Favour/Asebe_AI_Agent/blob/main/README.md" },
      { label: "Publishing orchestration and recovery changes", href: "https://github.com/Emmanuel-Asebe-Favour/Asebe_AI_Agent/commit/d1b4b66a4a354e0a696829286c2b6f873a62a6ca" },
      { label: "Verification and recovery audit log changes", href: "https://github.com/Emmanuel-Asebe-Favour/Asebe_AI_Agent/commit/205707ef800bb32f24bd02248bc1cd0fd46af31a" },
    ],
  },
  "mj-cake-n-mores": {
    summary: "A bakery application that brings customer browsing and product administration into one project.",
    status: "Public source available",
    sections: {
      problem: [
        "Customers need a clear way to browse bakery products. The bakery separately needs a way to maintain the catalog and support administrative workflows.",
      ],
      solution: [
        "Pair a responsive customer-facing storefront with a product management dashboard and connect those interfaces to the backend.",
      ],
      architecture: [
        "The application separates a React and TypeScript frontend built with Vite from a Go server. The frontend context connects bakery data to the storefront and dashboard, and the backend uses SQLite for storage.",
      ],
      decisions: [
        "Separate the customer-facing browsing experience from administrative product management while keeping product data available to both workflows.",
      ],
      challenges: [
        "The same catalog needs to serve shoppers and administrators. Changes made in the dashboard must be reflected consistently in the customer-facing interface.",
      ],
      contributions: [
        "I updated the administration dashboard, bakery data context, and Go backend as part of the public project update.",
      ],
      lessons: [
        "Defining a shared catalog model early makes it easier to keep management screens and customer views in sync.",
      ],
    },
    sources: [
      { label: "Frontend package manifest", href: "https://github.com/Emmanuel-Asebe-Favour/mjcakeNmores/blob/main/package.json" },
      { label: "Go and SQLite module manifest", href: "https://github.com/Emmanuel-Asebe-Favour/mjcakeNmores/blob/main/server/go.mod" },
      { label: "Dashboard and backend update", href: "https://github.com/Emmanuel-Asebe-Favour/mjcakeNmores/commit/79d0e78945e594ebb7b1946f385fe8d3a24ee3d9" },
    ],
  },
  "campusflow-next": {
    summary: "A collaborative Python helpdesk CLI for managing support tickets and maintaining reliable local records.",
    status: "Public source available",
    sections: {
      problem: [
        "Campus support needs a consistent way to prioritize, assign, and track issues. An invalid status change or a duplicate ticket ID can make the active queue unreliable.",
      ],
      solution: [
        "Use a command-line workflow for ticket creation, assignment, resolution, and reporting, with validation before state changes and durable local storage.",
      ],
      architecture: [
        "The Python CLI coordinates separate ticket, workflow, queue, reporting, and storage modules. The storage layer reads and writes versioned JSON. The project uses Python’s standard unittest library.",
      ],
      decisions: [
        "Enforce legal status transitions and validate incoming and persisted data. Select the next ticket ID using existing records so identifiers stay unique following a restart.",
      ],
      challenges: [
        "Loading saved tickets must preserve valid notes and assignments while rejecting invalid records. Reopening resolved tickets requires an explicit operation.",
      ],
      contributions: [
        "In the team project, I contributed to input validation, workflow protections, JSON persistence, ticket ID continuity, ticket notes, and automated testing.",
      ],
      lessons: [
        "Validation protects data during both normal commands and reloads. Regression tests for rejected changes are as important as tests for successful operations.",
      ],
    },
    sources: [
      { label: "Project documentation and test coverage", href: "https://github.com/Emmanuel-Asebe-Favour/CampusFlowNext/blob/main/README.md" },
    ],
  },
  "ascii-art": {
    summary: "A provisional overview of a private Go command-line project exploring text representation.",
    status: "Implementation review pending",
    sections: {
      problem: ["How can a text input be represented visually using the characters available in a terminal?"],
      solution: ["Explore a small Go CLI that transforms text into character-based artwork."],
    },
  },
};
