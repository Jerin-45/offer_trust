// Production Asynchronous Message Queue with Dead Letter Queue (DLQ) (Concept 15)
// Offloads heavy processing (OCR, AI analysis, Certificate generation) to background workers

export const JOB_STATUS = {
  QUEUED: 'QUEUED',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  DEAD_LETTER: 'DEAD_LETTER' // Job exceeded max retries and moved to DLQ
};

export const JOB_TYPES = {
  OCR_EXTRACT: 'OCR_EXTRACT',
  AI_OFFER_VERIFICATION: 'AI_OFFER_VERIFICATION',
  CERTIFICATE_GENERATION: 'CERTIFICATE_GENERATION',
  EMAIL_NOTIFICATION: 'EMAIL_NOTIFICATION',
  BULK_VERIFICATION: 'BULK_VERIFICATION'
};

class MessageQueue {
  constructor() {
    this.jobs = new Map();
    this.handlers = new Map();
    this.maxRetries = 3;
    this.isProcessing = false;
  }

  /**
   * Registers a worker handler function for a specific job type
   */
  registerWorker(jobType, handlerFn) {
    this.handlers.set(jobType, handlerFn);
  }

  /**
   * Enqueues a new background job
   * @param {string} type - JOB_TYPES
   * @param {object} payload - Job input parameters
   * @param {object} metadata - Optional correlation ID or priority
   * @returns {string} jobId
   */
  enqueue(type, payload, metadata = {}) {
    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const job = {
      id: jobId,
      type,
      payload,
      status: JOB_STATUS.QUEUED,
      attempts: 0,
      maxRetries: metadata.maxRetries || this.maxRetries,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      correlationId: metadata.correlationId || `corr_${Date.now()}`,
      result: null,
      error: null
    };

    this.jobs.set(jobId, job);
    console.info(`[MessageQueue] Enqueued job ${jobId} (${type}).`);

    // Trigger queue consumer asynchronously
    setTimeout(() => this.processQueue(), 10);
    return jobId;
  }

  /**
   * Consumes queued jobs
   */
  async processQueue() {
    if (this.isProcessing) return;
    this.isProcessing = true;

    try {
      for (const [jobId, job] of this.jobs.entries()) {
        if (job.status === JOB_STATUS.QUEUED) {
          await this._executeJob(job);
        }
      }
    } finally {
      this.isProcessing = false;
    }
  }

  async _executeJob(job) {
    job.status = JOB_STATUS.PROCESSING;
    job.attempts++;
    job.updatedAt = new Date().toISOString();

    const handler = this.handlers.get(job.type);

    if (!handler) {
      job.status = JOB_STATUS.FAILED;
      job.error = `No worker registered for job type ${job.type}`;
      return;
    }

    try {
      const result = await handler(job.payload, job);
      job.status = JOB_STATUS.COMPLETED;
      job.result = result;
      job.updatedAt = new Date().toISOString();
      console.info(`[MessageQueue] Job ${job.id} (${job.type}) completed successfully.`);
    } catch (err) {
      job.error = err.message || 'Worker execution failed';
      job.updatedAt = new Date().toISOString();

      if (job.attempts >= job.maxRetries) {
        // Move to Dead Letter Queue (DLQ)
        job.status = JOB_STATUS.DEAD_LETTER;
        console.error(`[MessageQueue: DLQ] Job ${job.id} exceeded ${job.maxRetries} retries. Moved to DEAD LETTER QUEUE.`);
      } else {
        job.status = JOB_STATUS.QUEUED; // Requeue for next retry
        console.warn(`[MessageQueue] Job ${job.id} failed (attempt ${job.attempts}). Re-queued.`);
      }
    }
  }

  /**
   * Retries a job from the Dead Letter Queue
   */
  retryDlqJob(jobId) {
    const job = this.jobs.get(jobId);
    if (job && job.status === JOB_STATUS.DEAD_LETTER) {
      job.status = JOB_STATUS.QUEUED;
      job.attempts = 0;
      job.error = null;
      setTimeout(() => this.processQueue(), 10);
      return true;
    }
    return false;
  }

  /**
   * Clears all jobs in the Dead Letter Queue
   */
  purgeDlq() {
    let count = 0;
    for (const [id, job] of this.jobs.entries()) {
      if (job.status === JOB_STATUS.DEAD_LETTER) {
        this.jobs.delete(id);
        count++;
      }
    }
    return count;
  }

  getJob(jobId) {
    return this.jobs.get(jobId) || null;
  }

  getMetrics() {
    let queued = 0, processing = 0, completed = 0, failed = 0, dlq = 0;

    for (const job of this.jobs.values()) {
      if (job.status === JOB_STATUS.QUEUED) queued++;
      else if (job.status === JOB_STATUS.PROCESSING) processing++;
      else if (job.status === JOB_STATUS.COMPLETED) completed++;
      else if (job.status === JOB_STATUS.FAILED) failed++;
      else if (job.status === JOB_STATUS.DEAD_LETTER) dlq++;
    }

    return {
      status: 'ACTIVE',
      totalJobs: this.jobs.size,
      queued,
      processing,
      completed,
      failed,
      deadLetterQueueCount: dlq,
      deadLetterJobs: Array.from(this.jobs.values()).filter(j => j.status === JOB_STATUS.DEAD_LETTER)
    };
  }
}

export const messageQueue = new MessageQueue();
