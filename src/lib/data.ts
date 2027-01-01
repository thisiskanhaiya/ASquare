import solutionsJson from "@content/solutions.json";
import servicesJson from "@content/services.json";
import trainingJson from "@content/training.json";
import engagementJson from "@content/engagement.json";
import glossaryJson from "@content/glossary.json";
import categoriesJson from "@content/resource-categories.json";
import type { EngagementModel, Service, Solution, TrainingCategory } from "./types";

// Static JSON today; swap these exports for API calls when a backend/CMS is connected.
export const solutions = solutionsJson as Solution[];
export const services = servicesJson as Service[];
export const training = trainingJson as { note: string; categories: TrainingCategory[] };
export const engagementModels = engagementJson as EngagementModel[];
export const glossary = (glossaryJson as { term: string; definition: string }[])
  .slice()
  .sort((a, b) => a.term.localeCompare(b.term));
export const resourceCategories = categoriesJson as { slug: string; index: string; title: string }[];
