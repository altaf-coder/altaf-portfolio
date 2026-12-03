import Link from "next/link";
import { Projects } from "@/components/site/projects";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="page-pad pt-10">
          <Link
            href="/"
            className="text-xs font-medium uppercase tracking-[0.28em] text-white/40 transition hover:text-white"
          >
            ← Home
          </Link>
        </div>
        <Projects />
      </main>
      <Footer />
    </>
  );
}
