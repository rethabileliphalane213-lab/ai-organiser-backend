#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/7bb0ed2bacd87fb847007f3a602381d4f08713a53815afe4c42eb51439b668e4/contract';
import startContract from '../../snapshots/7bb0ed2bacd87fb847007f3a602381d4f08713a53815afe4c42eb51439b668e4/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d6fbd296fe60530f5093cfe20fdcf73c18f8391b3fdd83d05600819dc57af300/contract';
import endContract from '../../snapshots/d6fbd296fe60530f5093cfe20fdcf73c18f8391b3fdd83d05600819dc57af300/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'ActionItem',
        column: 'description',
        to: 'task',
      }),
      this.dropColumn({ schema: 'public', table: 'ActionItem', column: 'completed' }),
      this.addColumn({
        schema: 'public',
        table: 'ActionItem',
        column: col('project', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'ActionItem',
        column: 'dueDate',
        type: 'text',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'ActionItem',
        column: 'status',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
