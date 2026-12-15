/**
 * narrative.ts — typed loader for the six-chapter script.
 * The words themselves live in ./content.json under `Sections.*`
 * (edit text there). This module only gives them a type.
 */
import { content, type ChapterCopy } from "./content";

export type NarrativeSection = ChapterCopy;

export const narrative = content.Sections;
