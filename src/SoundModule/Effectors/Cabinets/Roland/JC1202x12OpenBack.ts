export type { FilterBankCabinetParams as JC1202x12OpenBackParams } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `JC1202x12OpenBack`'s subclass for Roland JC-120 2x12 Open-Back.
 */
export class JC1202x12OpenBack extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.JC1202x12OpenBack);

    // `JC1202x12OpenBack` is connected by default
    this.activate();
  }
}
