import * as migration_20260905_094737_initial_schema from './20260905_094737_initial_schema';
import * as migration_20261226_082318_row_ids from './20261226_082318_row_ids';
import * as migration_20261226_082320_sizes_to_variants from './20261226_082320_sizes_to_variants';
import * as migration_20261226_082440_payload_v4 from './20261226_082440_payload_v4';

export const migrations = [
  {
    up: migration_20260905_094737_initial_schema.up,
    down: migration_20260905_094737_initial_schema.down,
    name: '20260905_094737_initial_schema',
  },
  {
    up: migration_20261226_082318_row_ids.up,
    down: migration_20261226_082318_row_ids.down,
    name: '20261226_082318_row_ids',
  },
  {
    up: migration_20261226_082320_sizes_to_variants.up,
    down: migration_20261226_082320_sizes_to_variants.down,
    name: '20261226_082320_sizes_to_variants',
  },
  {
    up: migration_20261226_082440_payload_v4.up,
    down: migration_20261226_082440_payload_v4.down,
    name: '20261226_082440_payload_v4'
  },
];
