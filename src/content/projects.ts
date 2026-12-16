export type Capture = {
  file: string;
  alt: string;
  caption: string;
  portrait?: boolean;
};

type Chapter = {
  title: string;
  paragraphs: string[];
  image?: Capture;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  color: string;
  cover: Capture;
  source?: string;
  demo?: string;
  chapters: Chapter[];
};

export const projects: Project[] = [
  {
    slug: "foc-ccmms",
    name: "FoC-CCMMS",
    category: "Full-stack application",
    summary: "A central place for lecturers to share course materials and students to find them across the Faculty of Computing at Bayero University, Kano.",
    role: "Full-stack developer",
    stack: ["Django", "PostgreSQL", "JavaScript", "PDF.js"],
    color: "periwinkle",
    cover: {
      file: "foc",
      alt: "Student dashboard with semester filters and course cards in My Courses.",
      caption: "The student dashboard shows courses for the current programme and level. All records in these screenshots are demonstration data.",
    },
    chapters: [
      {
        title: "One lecture, several departments",
        paragraphs: [
          "If two departments attend the same lecture, should the lecturer have to upload the same notes twice? That question shaped my final-year project, the Centralized Course Materials Management System.",
          "I mapped what each person needed to do. Administrators set up courses and teaching assignments. Lecturers publish material for their classes. Students need a short route to this semester’s notes and a way to look up a course from another session.",
        ],
        image: {
          file: "foc-lecturer",
          alt: "Lecturer dashboard showing the departments attached to a shared course.",
          caption: "The lecturer sees one teaching assignment even when more than one department attends.",
        },
      },
      {
        title: "Modelling a shared course",
        paragraphs: [
          "I separated three things that look identical on a timetable. The course holds the code and title. A curriculum entry places it in a department, level, session, and semester. A teaching offering connects compatible entries to the lecturers who teach them.",
          "In PostgreSQL, materials belong to the offering. That lets a lecturer publish a file once while students from both departments find it through their own course lists. Validation prevents entries from different terms being grouped by mistake.",
        ],
        image: {
          file: "foc-assignment",
          alt: "Administrator reviewing the proposed lecturer assignment and linked departments.",
          caption: "Before confirming an assignment, the administrator can review the existing arrangements, lecturers, and materials.",
        },
      },
      {
        title: "Checking who can change a file",
        paragraphs: [
          "I organised the Django code around accounts, courses, materials, and administration. Staff sign in with email and password. Lecturer invitations expire, and the student prototype uses a registration number for entry.",
          "A lecturer’s role alone doesn’t grant edit access. The server checks the teaching assignment and file ownership. A co-lecturer can read a colleague’s upload, while edits and deletion stay with the uploader.",
          "PostgreSQL holds file metadata. The documents live in private storage, and Django checks access before serving a preview or download. PDF.js renders previews in the browser.",
        ],
        image: {
          file: "foc-reader",
          alt: "An in-browser lecture document with page navigation, zoom and download controls.",
          caption: "Students can preview PDFs before downloading them.",
        },
      },
      {
        title: "Designing for a phone",
        paragraphs: [
          "I used Django templates, mobile-first CSS, and small JavaScript interactions. My Courses starts with the student’s current context. The wider catalogue lets students change level, semester, and session without cluttering that first view.",
          "On small screens, filters stack vertically and course cards stay in one column. This makes the same catalogue useful without fitting a desktop table onto a phone.",
        ],
        image: {
          file: "foc-mobile",
          alt: "Mobile course catalogue with stacked filters and a course result.",
          caption: "The mobile catalogue keeps each academic filter on its own line.",
          portrait: true,
        },
      },
      {
        title: "Testing failure paths",
        paragraphs: [
          "Replacing a file crosses two systems. A database transaction can roll back, but deleting a stored file cannot. I deferred removal of the original until the database commit succeeds and wrote a regression test for a failed replacement.",
          "Other Django tests cover access across shared departments, mismatched terms, ownership, revoked assignments, and cross-site request forgery protection.",
        ],
      },
      {
        title: "What I took away",
        paragraphs: [
          "The working academic prototype connects course setup, teaching assignments, uploads, and retrieval. The most useful design decision was separating a department’s curriculum from the class that actually meets.",
          "Before a wider rollout, I would strengthen student identity verification. A registration number identifies a student, but on its own it doesn’t prove who is signing in.",
        ],
      },
    ],
  },
  {
    slug: "eduvault",
    name: "EduVault",
    category: "Frontend prototype",
    summary: "A course library prototype that lets students browse by department and semester, then read a lecture PDF in the browser.",
    role: "Frontend developer",
    stack: ["JavaScript", "HTML", "CSS", "PDF.js"],
    color: "mint",
    source: "https://github.com/devUlama/eduvault",
    demo: "https://devulama.github.io/eduvault/",
    cover: {
      file: "eduvault",
      alt: "EduVault welcome page and entry point to the course library.",
      caption: "To try the reader, choose Computer Science, then 300 Level. Set the semester to All and open Lecture 1 in ITC 3304.",
    },
    chapters: [
      {
        title: "Finding the right lecture",
        paragraphs: [
          "During my industrial training, I built a frontend prototype for students in the Faculty of Computing. I wanted someone who knew their department and level to be able to find their notes without knowing a file name.",
          "I organised the journey around department, level, semester, course, and lecture. Each screen narrows the choices before the student opens a document.",
        ],
        image: {
          file: "eduvault-departments",
          alt: "Department choices in the EduVault library.",
          caption: "The first choice uses the academic structure students already know.",
        },
      },
      {
        title: "Remembering the route",
        paragraphs: [
          "I kept course and lecture data in separate JavaScript modules and generated the cards through the DOM. Semester filters change the list without requiring separate HTML for every combination.",
          "Moving between HTML pages meant I needed to preserve a student’s choices. I used localStorage for the selected department, level, course, and lecture. The browser can remember that context without a server account.",
        ],
      },
      {
        title: "Fitting a PDF on a small screen",
        paragraphs: [
          "I used PDF.js to draw each page onto a canvas. I calculated the display scale from the available width and used the device pixel ratio for the canvas resolution. The previous and next controls stay within the document’s page range.",
          "The static prototype includes sample PDFs for selected courses. It helped me separate the problem of finding a document from the problem of controlling who can publish it. I tackled the latter in FoC-CCMMS.",
        ],
      },
    ],
  },
  {
    slug: "wombat-coffee",
    name: "Wombat Coffee",
    category: "Responsive website",
    summary: "A responsive coffee landing page exploring fluid typography, compact navigation, and flexible layouts.",
    role: "Frontend developer",
    stack: ["HTML", "CSS", "JavaScript"],
    color: "peach",
    source: "https://github.com/devUlama/wombat-coffee",
    demo: "https://devulama.github.io/wombat-coffee/",
    cover: {
      file: "wombat",
      alt: "Wombat Coffee landing page showing coffee photography and three product categories.",
      caption: "The desktop layout gives single-origin coffee, blends, and brewing equipment equal space.",
    },
    chapters: [
      {
        title: "Three categories, one small screen",
        paragraphs: [
          "I used this frontend exercise to explore how a coffee brand’s navigation, introduction, and three product categories could share one page. The challenge was preserving a readable order when there was no room for columns.",
          "I wrote the HTML in reading order and started with a single column. A small JavaScript handler opens and closes the compact menu.",
        ],
      },
      {
        title: "Letting the content set the breakpoints",
        paragraphs: [
          "The navigation expands at 35em. The category cards wrap as space allows. At 62em, I use Flexbox to keep all three on one row.",
          "I used clamp() to let type scale smoothly between limits. That gave me a way to tune the reading experience between breakpoints without adding another full layout.",
        ],
      },
      {
        title: "What the exercise taught me",
        paragraphs: [
          "The finished page demonstrates responsive layout and navigation. The menu opens and closes, but its links are placeholders and there is no checkout.",
          "My main takeaway was to test the widths between familiar devices. The menu and the body copy start to feel cramped at different points, so I now check them independently.",
        ],
      },
    ],
  },
];
