export type { FilterBankCabinetParams as B1960Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Marshall 1960B.
 */
export class B1960 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.B1960);

    // `B1960` is connected by default
    this.activate();
  }
}
