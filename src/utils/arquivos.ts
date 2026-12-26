import { access, constants } from 'fs/promises';
import { PathLike } from 'fs';

export async function arquivoExisteEPodeSerLido(path: PathLike): Promise<boolean> {
  try {
    await access(path, constants.F_OK | constants.R_OK);
    return true;
  } catch (err) {
    return false;
  }
}