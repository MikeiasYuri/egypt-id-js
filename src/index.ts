export {
  formatEgyptId,
  isValidEgyptId,
  maskEgyptId,
  normalizeEgyptId,
  parseEgyptId,
  tryParseEgyptId,
} from './parse.js';
export type { EgyptIdGender, EgyptIdInfo } from './parse.js';
export { EGYPT_GOVERNORATES, getGovernorate } from './governorates.js';
export type { GovernorateInfo } from './governorates.js';
