import { motion } from "framer-motion";
import { Github, FolderGit2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import profile from "@/data/profile";
import { cn } from "@/lib/utils";

export default function Projects() {
  const { projects } = profile;

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  return (
    <AnimatedSection id="projects">
      <h2 className="section-title">Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.title}
            className={cn(
              "bg-card rounded-lg overflow-hidden shadow-sm",
              "border border-border transition-all duration-300",
              "hover:shadow-md hover:border-primary/20"
            )}
          >
            {/* Icon placeholder - no image */}
            <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <FolderGit2 className="w-16 h-16 text-primary/60" />
            </div>
            
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              
              {/* Tags - Keep these */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              {/* Only Source button - no Live Demo */}
              {project.sourceUrl && project.sourceUrl !== "#PROJECT1_REPO_URL" && (
                <Button size="sm" variant="outline" asChild>
                  <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-1 h-3 w-3" /> View Source
                  </a>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}