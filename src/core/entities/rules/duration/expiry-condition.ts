export type ExpiryCondition =
  | { type: "endOfTurn"; round: number }
  | { type: "startOfTurn"; round: number }
  | { type: "onZeroHp" }
  | { type: "onAnyAction" }
  | { type: "onSpecificAction"; actionId: string }
  | { type: "onLongRest" }
  | { type: "onShortRest" }
  | { type: "onInitiativeRoll" }
  | { type: "onAttack" }
  | { type: "onAttackHit" }
  | { type: "onAttackMiss" }
  | { type: "onCriticalHit" }
  | { type: "onDamageRoll" }
  | { type: "onDamageTaken" }
  | { type: "onDamageDealt" }
  | { type: "onHealingReceived" }
  | { type: "onSavingThrow" }
  | { type: "onSkillCheck" }
  | { type: "onMovement" }
  | { type: "onSpellCast" }
  | { type: "onTurnStart" }
  | { type: "onTurnEnd" }
  | { type: "onActivation" };
