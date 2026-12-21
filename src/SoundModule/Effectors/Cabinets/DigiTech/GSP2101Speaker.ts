export type { FilterBankCabinetParams as GSP2101SpeakerParams } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `GSP2101Speaker`'s subclass for DigiTech GSP 2101 Speaker.
 */
export class GSP2101Speaker extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.GSP2101Speaker);

    // `GSP2101Speaker` is connected by default
    this.activate();
  }
}
