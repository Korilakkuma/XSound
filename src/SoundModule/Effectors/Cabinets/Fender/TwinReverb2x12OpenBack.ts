export type { FilterBankCabinetParams as TwinReverb2x12OpenBackParams } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Fender Twin Reverb (2x12 Open-Back).
 */
export class TwinReverb2x12OpenBack extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.TwinReverb2x12OpenBack);

    // `TwinReverb2x12OpenBack` is connected by default
    this.activate();
  }
}
