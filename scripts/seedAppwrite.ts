// Loads src/data/mockStudios.ts + mockLibrary.ts into a real Appwrite project.
// Requires APPWRITE_API_KEY (server key, databases.write scope) — see docs/APPWRITE_SETUP.md.
// Safe to re-run: every document uses a deterministic ID and upsertDocument.
import 'dotenv/config';
import { Client, Databases, Permission, Role } from 'node-appwrite';
import { getJourneyProgress, getStageData, studios } from '../src/data/mockStudios.ts';
import { libraryItems } from '../src/data/mockLibrary.ts';
import type { StageSlug } from '../src/types/studio.ts';

const endpoint = process.env.VITE_APPWRITE_ENDPOINT;
const projectId = process.env.VITE_APPWRITE_PROJECT_ID;
const databaseId = process.env.VITE_APPWRITE_DATABASE_ID ?? 'innovation_atlas';
const apiKey = process.env.APPWRITE_API_KEY;

if (!endpoint || !projectId || !apiKey) {
  console.error('Missing VITE_APPWRITE_ENDPOINT, VITE_APPWRITE_PROJECT_ID, or APPWRITE_API_KEY.');
  console.error('Copy .env.example to .env.local and fill these in first — see docs/APPWRITE_SETUP.md.');
  process.exit(1);
}

const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
const databases = new Databases(client);

const STAGE_SLUGS: StageSlug[] = ['discover', 'validate', 'launch', 'scale'];
const OWNER_ID = 'seed-owner';
const READ_ONLY = [Permission.read(Role.users())];

async function upsert(collectionId: string, documentId: string, data: Record<string, unknown>, permissions = READ_ONLY) {
  await databases.upsertDocument({ databaseId, collectionId, documentId, data, permissions });
  console.log(`  ✓ ${collectionId}/${documentId}`);
}

async function main() {
  console.log(`Seeding database "${databaseId}"...`);

  console.log('studios:');
  for (const studio of studios) {
    await upsert('studios', studio.id, {
      name: studio.name,
      tagline: studio.tagline,
      status: studio.status,
      currentStage: studio.currentStage,
      ownerId: OWNER_ID,
      memberIds: [],
    });
  }

  console.log('stages, gate_criteria, evidence, notes:');
  for (const studio of studios) {
    const progress = getJourneyProgress(studio.id);
    if (progress.length === 0) continue; // studios without full mock stage data (Trailhead, Ledger)

    for (const slug of STAGE_SLUGS) {
      const stage = getStageData(studio.id, slug);
      if (!stage) continue;
      const stageId = `${studio.id}__${slug}`;

      await upsert('stages', stageId, {
        studioId: studio.id,
        stageSlug: stage.slug,
        state: stage.state,
        confidencePercent: stage.confidencePercent,
        headline: stage.subtitle,
        gateSummaryText: stage.gateSummaryText,
        gateSummaryFlag: stage.gateSummaryFlag,
        criteriaMetCount: stage.gateCriteria.metCount,
        criteriaTotalCount: stage.gateCriteria.totalCount,
        falsifiableMet: stage.gateCriteria.falsifiableMet,
        falsifiableTotal: stage.gateCriteria.falsifiableTotal,
        demandData: JSON.stringify(stage.demand),
        nextStepTitle: stage.nextStep.title,
        nextStepDescription: stage.nextStep.description,
        nextStepEstimatedTime: stage.nextStep.estimatedTime,
        railNote: stage.railNote,
        knowns: stage.knowns,
        unknowns: stage.unknowns,
      });

      for (const criterion of [...stage.gateCriteria.measured, ...stage.gateCriteria.foundation]) {
        await upsert('gate_criteria', `${stageId}__${criterion.id}`, {
          stageId,
          category: stage.gateCriteria.measured.includes(criterion) ? 'measured' : 'foundation',
          title: criterion.title,
          description: criterion.description,
          weight: criterion.weight,
          checked: criterion.checked,
          active: criterion.active ?? false,
          preRegistered: criterion.preRegistered ?? false,
          statusLabel: criterion.statusLabel,
          statusTone: criterion.statusTone,
          score: Number(criterion.score),
          scoreMax: criterion.scoreMax,
          scoreTone: criterion.scoreTone,
        });
      }

      for (const stat of stage.evidence) {
        await upsert('evidence', `${stageId}__${stat.id}`, {
          studioId: studio.id,
          stageId,
          label: stat.label,
          value: stat.value,
          sub: stat.sub,
        });
      }

      for (const note of stage.notes) {
        await upsert(
          'notes',
          `${stageId}__${note.id}`,
          { studioId: studio.id, stageId, authorId: OWNER_ID, authorName: note.authorName, body: note.body },
          [Permission.read(Role.users()), Permission.update(Role.user(OWNER_ID)), Permission.delete(Role.user(OWNER_ID))],
        );
      }
    }
  }

  console.log('library_items:');
  for (const item of libraryItems) {
    await upsert('library_items', item.id, {
      type: item.type,
      title: item.title,
      description: item.description,
      iconKey: item.iconKey,
      tags: item.tags,
      recommendedStages: item.recommendedStages,
    });
  }

  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
