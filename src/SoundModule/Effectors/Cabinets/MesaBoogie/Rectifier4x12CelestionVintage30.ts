export type { FilterBankCabinetParams as Rectifier4x12CelestionVintage30Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `Rectifier4x12CelestionVintage30`'s subclass for Mesa/Boogie Rectifier 4x12 Celestion Vintage 30.
 */
export class Rectifier4x12CelestionVintage30 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.Rectifier4x12CelestionVintage30);

    // `Rectifier4x12CelestionVintage30` is connected by default
    this.activate();
  }
}
