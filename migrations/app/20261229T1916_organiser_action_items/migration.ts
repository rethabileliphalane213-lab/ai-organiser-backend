#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7bb0ed2bacd87fb847007f3a602381d4f08713a53815afe4c42eb51439b668e4/contract';
import endContract from '../../snapshots/7bb0ed2bacd87fb847007f3a602381d4f08713a53815afe4c42eb51439b668e4/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9f605b52a488ae111549367380cbe0126824ad2b65fbe8eadd3672fb4c9aed8e/contract';
import startContract from '../../snapshots/9f605b52a488ae111549367380cbe0126824ad2b65fbe8eadd3672fb4c9aed8e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'dueDate' }),
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'owner' }),
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'priority' }),
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'project' }),
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'status' }),
      this.dropColumn({ schema: 'public', table: 'Organiser', column: 'task' }),
      this.createTable({
        schema: 'public',
        table: 'ActionItem',
        columns: [
          col('completed', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('dueDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('organiserId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('owner', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('priority', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Organiser',
        column: 'originalText',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActionItem',
        index: 'ActionItem_organiserId_idx_71f0ec37',
        columns: ['organiserId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActionItem',
        foreignKey: {
          name: 'ActionItem_organiserId_fkey',
          columns: ['organiserId'],
          references: { schema: 'public', table: 'Organiser', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
