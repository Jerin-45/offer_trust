// Atomic Transaction Coordinator (Concept 18: Distributed Transactions)
// Coordinates multi-operation updates atomically, rolling back if any step fails

export async function executeAtomicBatch(operations = []) {
  const executedSteps = [];

  try {
    const results = [];
    for (let i = 0; i < operations.length; i++) {
      const op = operations[i];
      const result = await op.execute();
      executedSteps.push({ operation: op, result });
      results.push(result);
    }

    return {
      success: true,
      committedOperationsCount: executedSteps.length,
      results
    };
  } catch (err) {
    console.error('[AtomicTransaction] Step failed. Initiating rollback sequence...', err);

    // Rollback in reverse order
    for (let i = executedSteps.length - 1; i >= 0; i--) {
      const step = executedSteps[i];
      if (step.operation.rollback) {
        try {
          await step.operation.rollback(step.result);
        } catch (rollbackErr) {
          console.error('[AtomicTransaction] Failed to rollback step:', rollbackErr);
        }
      }
    }

    throw new Error(`AtomicTransactionAborted: Multi-step transaction rolled back due to error: ${err.message}`, { cause: err });
  }
}
