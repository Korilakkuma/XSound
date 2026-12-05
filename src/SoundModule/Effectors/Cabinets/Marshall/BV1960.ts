export type { FilterBankCabinetParams as BV1960Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Marshall 1960BV (1960B Vintage).
 */
export class BV1960 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.BV1960);

    // `BV1960` is connected by default
    this.activate();
  }
}
