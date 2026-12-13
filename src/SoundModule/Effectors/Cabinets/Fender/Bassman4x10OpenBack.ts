export type { FilterBankCabinetParams as Bassman4x10OpenBackParams } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Fender Bassman (4x10 Open-Back).
 */
export class Bassman4x10OpenBack extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.Bassman4x10OpenBack);

    // `Bassman4x10OpenBack` is connected by default
    this.activate();
  }
}
