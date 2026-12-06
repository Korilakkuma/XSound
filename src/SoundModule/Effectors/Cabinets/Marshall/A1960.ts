export type { FilterBankCabinetParams as A1960Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `FilterBankCabinet`'s subclass for Marshall 1960A.
 */
export class A1960 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.A1960);

    // `A1960` is connected by default
    this.activate();
  }
}
