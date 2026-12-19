export type { FilterBankCabinetParams as Mark1x12BlackShadowMC90Params } from '../FilterBankCabinet';

import { FilterBankCabinet } from '../FilterBankCabinet';

/**
 * `Mark1x12BlackShadowMC90`'s subclass for Mesa/Boogie Mark 1x12 Black Shadow MC-90.
 */
export class Mark1x12BlackShadowMC90 extends FilterBankCabinet {
  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    // Initialize parameters
    this.param(FilterBankCabinet.FilterBankPresets.Mark1x12BlackShadowMC90);

    // `Mark1x12BlackShadowMC90` is connected by default
    this.activate();
  }
}
