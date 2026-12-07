
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ExperienceItem {
  title: string;
  company: string;
  companyLink: string;
  date: string;
  points: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "SDE - 2",
    company: "Aerchain",
    companyLink: "https://www.aerchain.io/",
    date: "June 2026 - Present",
    points: [
      "Architected and built a centralized Shared Permission Engine from scratch to manage granular access control and authorization across complex procurement workflows.",
      "Owned the end-to-end design, development, and delivery of product features, from understanding business requirements to production deployment.",
      "Collaborated with Product and Business teams to understand customer pain points, evaluate technical feasibility, and design scalable solutions.",
      "Conducted peer code reviews across the engineering team, ensuring code quality, maintainability, architectural consistency, and coding standards."
    ]
  },
  {
    title: "SDE - 1",
    company: "Aerchain",
    companyLink: "https://www.aerchain.io/",
    date: "February 2023 - June 2026",
    points: [
      "Redesigned the application's authentication architecture to support SSO, Social Login, and Magic Link authentication, including secure token-based flows and third-party identity provider integrations.",
      "Optimized 30+ REST API endpoints through database query optimization, parallel execution, and performance bottleneck analysis, reducing API response times by 50%.",
      "Took ownership of production issues, performed root cause analysis, and coordinated with Product, QA, and Customer Support teams to deliver timely fixes.",
      "Designed and developed enterprise integration APIs for SAP and Syspro, automating customer data synchronization across procurement and ERP systems.",
      "Served as the Single Point of Contact (SPOC) for sprint issue resolution, coordinating with cross-functional teams to prioritize and resolve critical issues."
    ]
  },
  {
    title: "SDE - Intern",
    company: "MountBlue Technologies",
    companyLink: "https://www.mountblue.io/",
    date: "November 2022 - February 2023",
    points: [
      "Completed intensive full-stack development training focused on React.js, Node.js, JavaScript, and RESTful APIs.",
      "Designed and developed multiple web applications, including an e-commerce platform and CRUD applications.",
      "Applied clean coding principles to improve code readability, performance, and maintainability.",
      "Participated in coding challenges, peer reviews, and group discussions to strengthen problem-solving and collaboration skills."
    ]
  }
];
const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-heading mb-12">
          <span className="font-mono text-highlight mr-2">02.</span> Where I've Worked
        </h2>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="md:w-32 mb-6 md:mb-0">
            <div className="flex md:flex-col overflow-x-auto whitespace-nowrap md:whitespace-normal">
              {experiences.map((exp, i) => (
                <Button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  variant="ghost"
                  className={`justify-start font-mono text-sm px-4 py-2 border-b-2 md:border-b-0 md:border-l-2 rounded-none transition-all ${
                    activeTab === i
                      ? "text-highlight border-highlight"
                      : "text-slate border-navy-light hover:bg-navy-light/20 hover:text-slate-light"
                  }`}
                >
                  {exp.company.split(' ')[0]}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <div className="animate-fade-in" key={activeTab}>
              <h3 className="text-xl text-slate-light font-semibold mb-1">
                {experiences[activeTab].title}{" "}
                <span className="text-highlight">@ <a href={experiences[activeTab].companyLink} target="_blank" rel="noopener noreferrer" style={{cursor: 'pointer'}}>{experiences[activeTab].company}</a></span>
              </h3>
              <p className="font-mono text-sm text-slate mb-4">
                {experiences[activeTab].date}
              </p>
              <ul className="space-y-4">
                {experiences[activeTab].points.map((point, i) => (
                  <li key={i} className="flex">
                    <span className="text-highlight mr-2 mt-1.5 flex-shrink-0">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
