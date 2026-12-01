// Guard for a public repository: fails if anything that looks like a secret
// or a pointer to private infrastructure sneaks into the tree.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';