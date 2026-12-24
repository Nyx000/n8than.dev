import type { ImageMetadata } from 'astro';
import buildSheet from '../assets/projects/build-sheet-studio.webp';
import dashboard from '../assets/projects/cafenightclub.webp';
import dashboardClip from '../assets/projects/cafenightclub.mp4';
import lounge from '../assets/projects/level-tools.webp';

/**
 * Where a project stands. Each word is a public claim, so it has to match the record:
 *   live        running somewhere a visitor can open and use (a repo link alone doesn't count)
 *   delivered   client work, built and handed to the client; says nothing about whether it is in use
 *   maintained  public code that still gets updates
 *   stable      public code that is finished and works as published; not being developed now
 *   retired     superseded or shut down; the code stays up for reference, not for use
 */
export type ProjectStatus = 'live' | 'delivered' | 'maintained' | 'stable' | 'retired';

export interface Feature {
  /** One line for the home page. */
  brief: string;
  picture: ImageMetadata;
  /** A silent loop that plays over the picture, which should be its first frame. */
  clip?: string;
  alt: string;
  caption: string;
}

export interface Project {
  title: string;
  description: string;
  /** Set for the three shown large here and listed on the home page. */
  feature?: Feature;
  url?: string;
  tags: string[];
  status: ProjectStatus;
  /** Shown beside `delivered` and `retired`. */
  statusYear?: number;
  /** Real counts only. */
  stats?: { label: string; value: string }[];
  /** HTML. Read in full beside a large project, folded away under a small one. */
  details?: string;
}

/** The project's anchor on /projects. */
export function slugOf({ title }: Project): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export function statusLabel({ status, statusYear }: Project): string {
  return statusYear ? `${status} ${statusYear}` : status;
}

/**
 * Depth is deliberately uneven. Three projects get a picture and their full write-up;
 * the rest are short, with at most one more thing behind a fold. Giving every entry
 * equal airtime flattened the ranking and buried the good ones.
 *
 * The order here is the order shown; retired work goes last.
 */
export const projects: Project[] = [
  {
    title: 'Build Sheet Studio',
    status: 'delivered',
    statusYear: 2026,
    description:
      'Client work for Solid Wood Worx, delivered and paid July 2026. They sell CNC-cut plywood drawer kits for overland vehicles through Shopify, and turning an order into a build meant an experienced person deducing the parts, counts, and hardware by hand. The tool does that deduction from a versioned catalog and prints the sheet.',
    feature: {
      brief: "turns a shop's order into a printable build sheet for its CNC crew",
      picture: buildSheet,
      alt: 'The top of a printed checklist: an order number, then each panel, shelf and screw to pack, box by box, with squares to tick.',
      caption: 'A printed sheet for a made-up kit and order.',
    },
    tags: ['Python', 'FastAPI', 'Uvicorn', 'Jinja2', 'YAML', 'pdfplumber', 'OCR'],
    stats: [{ label: 'Catalogs', value: '9' }],
    details: `
      <p class="hook">A 4Runner generation change moves the part-number series, the slide length, and the turnbuckle. That mapping lived in one senior builder's head and on hand-maintained paper checklists. It now lives in a versioned catalog that can be diffed, linted, and reviewed.</p>
      <ul class="highlights">
        <li><strong>Adding a kit means adding a file.</strong> Every vehicle-specific fact — parts, rules, sheet layout, provenance — lives in a versioned YAML catalog. Nine catalogs ship today and none of them needed code.</li>
        <li><strong>It says when it doesn't know.</strong> An order it can't fully resolve produces a gap report naming exactly what it couldn't work out. Two lint gates check every catalog before it ships, and the sheet renderer is pinned to golden files so printed output can't quietly drift.</li>
        <li><strong>Built to be self-hosted.</strong> Intake reads order PDFs and screenshots through one deterministic parser (pdfplumber plus platform OCR), with optional Shopify pull by order number. Handed over as source, built to run on their own hardware with no vendor account and no dependency on me.</li>
      </ul>`,
  },
  {
    title: 'CafeNightClub',
    status: 'live',
    description:
      'A full-stack ordering platform I built for the 80+ night-shift staff I worked alongside at Scripps Health, in production January–March 2026 with real orders flowing through it every shift. It runs today as a public demo: no sign-in, no account, just order from it.',
    feature: {
      brief: "ordering app a hospital's night shift used in production",
      picture: dashboard,
      clip: dashboardClip,
      alt: 'The dashboard: an order halfway from placed to ready, over slow waves of teal, violet and red.',
      caption: 'The dashboard, with an order being made.',
    },
    url: 'https://cafenightclub.com',
    tags: ['Next.js', 'React 19', 'Supabase', 'Tailwind CSS', 'TypeScript'],
    stats: [
      { label: 'Orders', value: '88' },
      { label: 'Users', value: '97' },
      { label: 'Nights', value: '27' },
    ],
  },
  {
    title: 'Level Tools',
    status: 'maintained',
    description:
      "An s&box editor library that adds 80 tools to the editor's built-in MCP server, so an AI agent can build levels with the engine's own systems: terrain, editable mesh geometry, the navmesh, prefabs and their overrides, physics traces and collision rules. It is made for precise edits a person asks for, like raising a hill or bevelling an edge, not procedural generation. MIT licensed.",
    feature: {
      brief: '80 tools that let AI agents build levels in the s&box game editor',
      picture: lounge,
      alt: 'A brick fireplace at night in a wood-paneled lounge, with a wreath above it and stockings, candles and a snow globe along the mantel.',
      caption: 'The fireside lounge in a Christmas level built with Level Tools.',
    },
    url: 'https://github.com/Nyx000/level-tools',
    tags: ['C#', 's&box', 'MCP'],
    stats: [
      { label: 'Tools', value: '80' },
      { label: 's&box bugs reported', value: '12' },
    ],
    details: `
      <p class="hook">The editor's MCP server already lets an agent run any C#. Level Tools adds what that route lacks: edits the person can step back through with Ctrl+Z, inputs checked before anything changes, and a note on what to do instead when a call is refused.</p>
      <ul class="highlights">
        <li><strong>Building with it found bugs in s&amp;box itself.</strong> Twelve of them, in terrain, prefabs, mesh bevels, the seating component and the editor's own MCP tools. Each went to Facepunch with reproduction steps, and three are <a href="https://github.com/Facepunch/sbox-public/issues?q=is%3Aissue%20author%3ANyx000%20reason%3Acompleted" target="_blank" rel="noopener noreferrer">fixed upstream</a> so far.</li>
      </ul>`,
  },
  {
    title: 'WarmupTS',
    status: 'maintained',
    description:
      "A TypeScript framework for Counter-Strike 2 gamemodes written with Valve's cs_script. The engine lets a script register each callback only once; WarmupTS registers all of them and hands every event to every plugin, so a headshot rule and a weapon ladder can both react to the same kill without knowing about each other. Plugins hot-reload in the local game client, and the built script runs on Windows and Linux dedicated servers. Early, MIT.",
    url: 'https://github.com/Nyx000/warmup-ts',
    tags: ['TypeScript', 'Bun', 'CS2', 'cs_script'],
  },
  {
    title: 'n8than.dev',
    status: 'live',
    description:
      'This site. Astro 7 and hand-written CSS, static-first with JavaScript only where it earns it — the dithered Citadel on the home page, view transitions. Enforced Content-Security-Policy and a full security-header set, on Caddy on a Hetzner VPS with CI deploys.',
    tags: ['Astro 7', 'TypeScript', 'CSS'],
  },
  {
    title: 'acinfinity-ble',
    status: 'stable',
    description:
      'A clean-room Bluetooth LE implementation of the AC Infinity UIS grow-controller protocol: read sensors and write settings directly, with no vendor cloud account and no network dependency. Extracted from my grow tent system, where it drove live hardware from June to October 2026. It is finished and works as published; development is paused for now and the repository is read-only. MIT licensed.',
    url: 'https://github.com/Nyx000/acinfinity-ble',
    tags: ['TypeScript', 'BLE', 'Reverse Engineering', 'Protocols', 'Node'],
    stats: [
      { label: 'Tests', value: '165' },
      { label: 'CRC vectors', value: '20,000' },
      { label: 'Runtime dependencies', value: '0' },
    ],
    details: `
      <p class="hook">The wire protocol isn't published and the official app mirrors everything through the vendor's cloud. This repository is that protocol, written down with the provenance of each finding, plus a tested implementation of it.</p>
      <ul class="highlights">
        <li><strong>It documents the trap.</strong> Controller settings only apply as one bundled write — a lone single-field write sends zero bytes and reports no error. That is the class of bug a unit test against your own encoder can never catch, because your encoder is correct and the device simply ignores it.</li>
      </ul>`,
  },
  {
    title: 'claude-upgrade-audit',
    status: 'stable',
    description:
      "A Claude Code skill to run when the model or Claude Code itself changes. It starts from Claude Code's built-in /doctor prompt-audit, then reads each release's changelog against local hooks and settings and records every decision in a ledger. MIT licensed.",
    url: 'https://github.com/Nyx000/claude-upgrade-audit',
    tags: ['Claude Code', 'PowerShell', 'Bash'],
  },
  {
    title: 'Arenula',
    status: 'retired',
    statusYear: 2026,
    description:
      'MCP tooling for the s&box game engine, built three months before the engine shipped its own. Three servers gave an AI coding assistant real hands inside the editor: manipulating scenes, compiling code, managing assets, and reading an offline type reference covering ~1,800 types and ~15,000 members. Retired November 2026; the repository is archived.',
    url: 'https://github.com/Nyx000/arenula-mcp',
    tags: ['C#', 'TypeScript', 'Node', 'MCP', 'SSE', 's&box'],
    stats: [
      { label: 'Servers', value: '3' },
      { label: 'Types indexed', value: '~1,800' },
    ],
    details: `
      <p class="hook">An assistant that can only write code into a file is guessing about the result. Arenula let it change the scene, compile, and read back what actually happened. <a href="https://nyx000.github.io/arenula-mcp/" target="_blank" rel="noopener noreferrer">Read the docs</a></p>
      <ul class="highlights">
        <li><strong>Every write proved itself.</strong> Mutations returned a <code>verified</code> read-back of engine state, so the caller could tell a real change from a silent no-op. Anything that didn't resolve to a real engine resource errored with a usable suggestion.</li>
      </ul>`,
  },
];
