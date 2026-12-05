export type { FilterBankCabinetParams as AV1960Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Marshall 1960AV (1960A Vintage).
 */
export class AV1960 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.AV1960);

    // `AV1960` is connected by default
    this.activate();
  }
}
