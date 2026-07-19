"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { projects } from "@/lib/data";
import type { ProjectItem } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function ProjectsClient() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Our Work</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">Featured Projects</h1>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">A taste of the events we&apos;ve had the privilege to cater across Portland.</p>
          </div>

          <Tabs value={activeTab} onValueChange={(v: string | null) => setActiveTab(v || "All")} className="w-full mb-10">
            <TabsList className="justify-center flex-wrap h-auto gap-1 bg-transparent">
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat} className="rounded-full">{cat}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <Card key={project.slug} className="glass-card overflow-hidden transition-shadow hover:shadow-lg">
                <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <FontAwesomeIcon icon={project.icon} className="size-3 text-primary" />
                    <Badge variant="secondary" className="text-xs">{project.category}</Badge>
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.details.map((d, j) => (
                      <Badge key={j} variant="outline" className="text-xs">{d}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
