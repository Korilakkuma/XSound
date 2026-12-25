export type { FilterBankCabinetParams as Soldano4x12CelestionVintage30Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `Soldano4x12CelestionVintage30`'s subclass for Soldano 4x12 Celestion Vintage 30.
 */
export class Soldano4x12CelestionVintage30 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.Soldano4x12CelestionVintage30);

    // `Soldano4x12CelestionVintage30` is connected by default
    this.activate();
  }
}
