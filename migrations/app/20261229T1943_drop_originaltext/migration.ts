#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/d135dc30336c93c6733e0c1478eeae06632d7bfe1e1d9a5883a16aa19629016f/contract';
import endContract from '../../snapshots/d135dc30336c93c6733e0c1478eeae06632d7bfe1e1d9a5883a16aa19629016f/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d6fbd296fe60530f5093cfe20fdcf73c18f8391b3fdd83d05600819dc57af300/contract';
import startContract from '../../snapshots/d6fbd296fe60530f5093cfe20fdcf73c18f8391b3fdd83d05600819dc57af300/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'Organiser', column: 'originalText' })];
  }
}

MigrationCLI.run(import.meta.url, M);
