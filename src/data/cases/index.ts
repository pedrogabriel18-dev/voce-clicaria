import type { CaseDefinition } from '../../types/game';
import { case01 } from './case01';
import { case02 } from './case02';
import { case03 } from './case03';
import { case04 } from './case04';
import { case05 } from './case05';
import { case06 } from './case06';
import { case07 } from './case07';
import { case08 } from './case08';
import { case09 } from './case09';
import { case10 } from './case10';
import { case11 } from './case11';
import { case12 } from './case12';
import { TUTORIAL_CASE, TUTORIAL_CASE_ID } from '../tutorialCase';

export { TUTORIAL_CASE, TUTORIAL_CASE_ID };

export const CAMPAIGN_CASES: CaseDefinition[] = [
  case01,
  case02,
  case03,
  case04,
  case05,
  case06,
  case07,
  case08,
  case09,
  case10,
  case11,
  case12,
];

export function getCaseById(caseId: string): CaseDefinition | undefined {
  if (caseId === TUTORIAL_CASE_ID) {
    return TUTORIAL_CASE;
  }
  return CAMPAIGN_CASES.find((c) => c.id === caseId);
}

