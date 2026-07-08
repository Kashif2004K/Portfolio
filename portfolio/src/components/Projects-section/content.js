import cardImg from "../../assets/project-photos/tame-impala.jpeg";
import cardImg2 from "../../assets/project-photos/project-1.png";
import cardImg3 from "../../assets/project-photos/project-2.png";
import cardImg4 from "../../assets/project-photos/project-3.png";

const projects = [
  {
    id: 1,
    title: "AI Interview Platform ",
    description:
      "A full-stack AI interview platform that lets users register, log in, and run text or voice-based mock interviews in real time. It uses the OpenAI API to score answers and generate per-question and final feedback reports, with JWT-based authentication and an interview history dashboard.",
    image: cardImg4,
    variant: "normal",
    link: "https://ai-interview-five-murex.vercel.app/",
  },

  {
    id: 2,
    title: "AI Resume Builder",
    description:
      "A smart resume builder web app that allows users to create, edit, and preview resumes in real time with AI assistance. It includes features like AI-generated bullet points, ATS resume scoring, multiple templates, and PDF export.",
    image: cardImg3,
    variant: "reverse",
    link: "https://ai-resume-builder-eta-flax.vercel.app/",
  },
  {
    id: 3,
    title: "TrackJob",
    description:
      "A clean and responsive Job Tracker frontend project that helps users organize and monitor their job applications in one place. It allows users to add job entries with details like company, role, and status (applied, interview, rejected), and provides an intuitive dashboard to quickly view application progress and stay organized during the job hunt.",
    image: cardImg2,
    variant: "normal",
    link: "https://job-tracker-rouge-five.vercel.app/",
  },
];

export default projects;
