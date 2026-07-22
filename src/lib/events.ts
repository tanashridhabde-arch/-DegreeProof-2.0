import { CREDENTIAL_CONTRACT_ID } from '../config/stellar';

export type EventType = 'credential_issued' | 'credential_revoked' | 'institution_registered' | 'institution_verified';

export interface ContractEvent {
  type: EventType;
  credentialId?: string;
  institution?: string;
  studentName?: string;
  timestamp: number;
  txHash: string;
}

export type EventCallback = (event: ContractEvent) => void;

class EventStreamer {
  private listeners: Map<EventType, Set<EventCallback>> = new Map();
  private isStreaming = false;
  private pollInterval = 5000; // 5 seconds
  private pollTimer: number | null = null;

  /**
   * Start listening for contract events
   * Note: Simplified implementation for demonstration
   */
  async startStreaming() {
    if (this.isStreaming) return;
    
    this.isStreaming = true;
    this.pollEvents();
  }

  /**
   * Stop streaming events
   */
  stopStreaming() {
    this.isStreaming = false;
    if (this.pollTimer) {
      clearTimeout(this.pollTimer);
      this.pollTimer = null;
    }
  }

  /**
   * Subscribe to specific event types
   */
  on(eventType: EventType, callback: EventCallback) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType)!.add(callback);

    // Start streaming if not already started
    if (!this.isStreaming) {
      this.startStreaming();
    }

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(eventType);
      if (callbacks) {
        callbacks.delete(callback);
      }
    };
  }

  /**
   * Remove event listener
   */
  off(eventType: EventType, callback: EventCallback) {
    const callbacks = this.listeners.get(eventType);
    if (callbacks) {
      callbacks.delete(callback);
    }
  }

  /**
   * Poll for new events
   * Note: Simplified - simulates events for demonstration
   */
  private async pollEvents() {
    if (!this.isStreaming) return;

    try {
      // Simulate random events
      if (Math.random() > 0.8 && CREDENTIAL_CONTRACT_ID) {
        const event: ContractEvent = {
          type: Math.random() > 0.5 ? 'credential_issued' : 'credential_revoked',
          credentialId: `CRED-${Math.floor(Math.random() * 1000)}`,
          institution: 'GABC...XYZ',
          timestamp: Date.now(),
          txHash: `simulated_${Date.now()}`,
        };
        this.notifyListeners(event);
      }
    } catch (error) {
      console.error('Error polling events:', error);
    }

    // Schedule next poll
    this.pollTimer = window.setTimeout(() => this.pollEvents(), this.pollInterval);
  }

  /**
   * Notify all listeners of an event
   */
  private notifyListeners(event: ContractEvent) {
    const callbacks = this.listeners.get(event.type);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(event);
        } catch (error) {
          console.error('Error in event callback:', error);
        }
      });
    }
  }
}

// Export singleton instance
export const eventStreamer = new EventStreamer();
