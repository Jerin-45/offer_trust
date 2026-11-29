// Production Saga Orchestrator with Compensating Transactions (Concept 19: Saga Pattern)
// Manages multi-stage recruitment verification workflows with automatic compensation upon failure

export const SAGA_STATES = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  COMPLETED: 'Completed',
  FAILED: 'Failed',
  MANUAL_REVIEW: 'Needs Manual Review'
};

export class OfferVerificationSaga {
  constructor(sagaId, context = {}) {
    this.sagaId = sagaId || `saga_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    this.context = context;
    this.status = SAGA_STATES.PENDING;
    this.steps = [];
    this.completedSteps = [];
    this.currentStepIndex = 0;
    this.error = null;
  }

  /**
   * Defines a workflow step with forward action and compensating undo action
   */
  addStep(name, forwardFn, compensateFn = null) {
    this.steps.push({
      name,
      forward: forwardFn,
      compensate: compensateFn
    });
    return this;
  }

  /**
   * Executes the Saga from beginning to end
   */
  async execute() {
    this.status = SAGA_STATES.PROCESSING;
    console.info(`[Saga: ${this.sagaId}] Starting offer verification workflow (${this.steps.length} steps)...`);

    for (let i = 0; i < this.steps.length; i++) {
      this.currentStepIndex = i;
      const step = this.steps[i];

      try {
        console.info(`[Saga: ${this.sagaId}] Executing Step ${i + 1}/${this.steps.length}: ${step.name}`);
        const stepResult = await step.forward(this.context);
        this.context[step.name] = stepResult;
        this.completedSteps.push(step);
      } catch (err) {
        this.error = err;
        console.error(`[Saga: ${this.sagaId}] Step "${step.name}" failed: ${err.message}. Starting compensating actions...`);
        await this._compensate();
        this.status = SAGA_STATES.FAILED;
        throw new Error(`SagaExecutionFailed on step "${step.name}": ${err.message}`, { cause: err });
      }
    }

    this.status = SAGA_STATES.COMPLETED;
    console.info(`[Saga: ${this.sagaId}] Workflow completed successfully with status: ${this.status}.`);
    return {
      sagaId: this.sagaId,
      status: this.status,
      context: this.context
    };
  }

  /**
   * Runs compensating actions in reverse order for completed steps
   */
  async _compensate() {
    for (let i = this.completedSteps.length - 1; i >= 0; i--) {
      const step = this.completedSteps[i];
      if (step.compensate) {
        try {
          console.warn(`[Saga: ${this.sagaId}] Compensating step: ${step.name}`);
          await step.compensate(this.context);
        } catch (compErr) {
          console.error(`[Saga: ${this.sagaId}] Compensation failed for step "${step.name}":`, compErr);
        }
      }
    }
  }

  getStatus() {
    return {
      sagaId: this.sagaId,
      status: this.status,
      currentStep: this.steps[this.currentStepIndex]?.name || 'N/A',
      completedStepsCount: this.completedSteps.length,
      totalStepsCount: this.steps.length,
      error: this.error ? this.error.message : null
    };
  }
}
