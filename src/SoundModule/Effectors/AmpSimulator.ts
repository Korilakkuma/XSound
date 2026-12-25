import type { JC120Params } from './Preamps/JC120';
import type { GSP2101Params } from './Preamps/GSP2101';
import type { TwinReverbParams } from './Preamps/Fender/TwinReverb';
import type { BassmanParams } from './Preamps/Fender/Bassman';
import type { JTM45Params } from './Preamps/Marshall/JTM45';
import type { JMPParams } from './Preamps/Marshall/JMP';
import type { JCM800Params } from './Preamps/Marshall/JCM800';
import type { MarkParams } from './Preamps/MesaBoogie/Mark';
import type { RectifierParams } from './Preamps/MesaBoogie/Rectifier';
import type { SLO100Params } from './Preamps/Soldano/SLO100';
import type { Studio5150Params } from './Preamps/Peavey/Studio5150';
import type { UberschallParams } from './Preamps/Bogner/Uberschall';
import type { AC30Params } from './Preamps/VOX/AC30';
import type { DR103Params } from './Preamps/Hiwatt/DR103';
import type { OR120Params } from './Preamps/Orange/OR120';
import type { CrushPro120Params } from './Preamps/Orange/CrushPro120';
import type { Savage120Params } from './Preamps/ENGL/Savage120';
import type { Fireball100Params } from './Preamps/ENGL/Fireball100';
import type { SimpleCabinetParams } from './Cabinets/SimpleCabinet';
import type { FilterBankCabinetParams } from './Cabinets/FilterBankCabinet';
import type { IRCabinetParams } from './Cabinets/IRCabinet';
import type { JC1202x12OpenBackParams } from './Cabinets/Roland/JC1202x12OpenBack';
import type { GSP2101SpeakerParams } from './Cabinets/DigiTech/GSP2101Speaker';
import type { TwinReverb2x12OpenBackParams } from './Cabinets/Fender/TwinReverb2x12OpenBack';
import type { Bassman4x10OpenBackParams } from './Cabinets/Fender/Bassman4x10OpenBack';
import type { A1960Params } from './Cabinets/Marshall/A1960';
import type { B1960Params } from './Cabinets/Marshall/B1960';
import type { AV1960Params } from './Cabinets/Marshall/AV1960';
import type { BV1960Params } from './Cabinets/Marshall/BV1960';
import type { Mark1x12BlackShadowMC90Params } from './Cabinets/MesaBoogie/Mark1x12BlackShadowMC90';
import type { Rectifier4x12CelestionVintage30Params } from './Cabinets/MesaBoogie/Rectifier4x12CelestionVintage30';
import type { Soldano4x12CelestionVintage30Params } from './Cabinets/Soldano/Soldano4x12CelestionVintage30';

import { Effector } from './Effector';
import { JC120 } from './Preamps/JC120';
import { GSP2101 } from './Preamps/GSP2101';
import { TwinReverb } from './Preamps/Fender/TwinReverb';
import { Bassman } from './Preamps/Fender/Bassman';
import { JTM45 } from './Preamps/Marshall/JTM45';
import { JMP } from './Preamps/Marshall/JMP';
import { JCM800 } from './Preamps/Marshall/JCM800';
import { Mark } from './Preamps/MesaBoogie/Mark';
import { Rectifier } from './Preamps/MesaBoogie/Rectifier';
import { SLO100 } from './Preamps/Soldano/SLO100';
import { Studio5150 } from './Preamps/Peavey/Studio5150';
import { Uberschall } from './Preamps/Bogner/Uberschall';
import { AC30 } from './Preamps/VOX/AC30';
import { DR103 } from './Preamps/Hiwatt/DR103';
import { OR120 } from './Preamps/Orange/OR120';
import { CrushPro120 } from './Preamps/Orange/CrushPro120';
import { Savage120 } from './Preamps/ENGL/Savage120';
import { Fireball100 } from './Preamps/ENGL/Fireball100';
import { SimpleCabinet } from './Cabinets/SimpleCabinet';
import { FilterBankCabinet } from './Cabinets/FilterBankCabinet';
import { IRCabinet } from './Cabinets/IRCabinet';
import { JC1202x12OpenBack } from './Cabinets/Roland/JC1202x12OpenBack';
import { GSP2101Speaker } from './Cabinets/DigiTech/GSP2101Speaker';
import { TwinReverb2x12OpenBack } from './Cabinets/Fender/TwinReverb2x12OpenBack';
import { Bassman4x10OpenBack } from './Cabinets/Fender/Bassman4x10OpenBack';
import { A1960 } from './Cabinets/Marshall/A1960';
import { B1960 } from './Cabinets/Marshall/B1960';
import { AV1960 } from './Cabinets/Marshall/AV1960';
import { BV1960 } from './Cabinets/Marshall/BV1960';
import { Mark1x12BlackShadowMC90 } from './Cabinets/MesaBoogie/Mark1x12BlackShadowMC90';
import { Rectifier4x12CelestionVintage30 } from './Cabinets/MesaBoogie/Rectifier4x12CelestionVintage30';
import { Soldano4x12CelestionVintage30 } from './Cabinets/Soldano/Soldano4x12CelestionVintage30';

export type PreampType = 'jc-120' | 'gsp2101' | 'twin' | 'bassman' | 'jtm45' | 'jmp' | 'jcm800' | 'mark' | 'rectifier' | 'slo-100' | '5150' | 'uberschall' | 'ac30' | 'dr103' | 'or120' | 'pro120' | 'savage120' | 'fireball100';

export type CabinetType = 'simple' | 'filterbank' | 'IR' | 'jc-1202x12' | 'gsp2101speaker' | 'twin2x12' | 'bassman4x10' | '1960A' | '1960B' | '1960AV' | '1960BV' | 'mark1x12' | 'rectifier4x12' | 'soldano4x12';

export type PreampCurve = Float32Array<ArrayBuffer> | null;

export type AmpSimulatorParams = {
  state?: boolean,
  type?: PreampType,  // for compatible
  preampType?: PreampType,
  cabinetType?: CabinetType,
  preamp?: JC120Params | GSP2101Params | TwinReverbParams | BassmanParams | JTM45Params | JMPParams | JCM800Params | MarkParams | RectifierParams | SLO100Params | Studio5150Params | UberschallParams | AC30Params | DR103Params | OR120Params | CrushPro120Params | Savage120Params | Fireball100Params,
  cabinet?: SimpleCabinetParams | FilterBankCabinetParams | IRCabinetParams | JC1202x12OpenBackParams | GSP2101SpeakerParams | TwinReverb2x12OpenBackParams | Bassman4x10OpenBackParams | A1960Params | B1960Params | AV1960Params | BV1960Params | Mark1x12BlackShadowMC90Params | Rectifier4x12CelestionVintage30Params | Soldano4x12CelestionVintage30Params
};

/**
 * Effector's subclass for Amp Simulator.
 */
export class AmpSimulator extends Effector {
  private preampType: PreampType   = 'jmp';
  private cabinetType: CabinetType = 'simple';

  private preamp: JC120 | GSP2101 | TwinReverb | Bassman | JTM45 | JMP | JCM800 | Mark | Rectifier | SLO100 | Studio5150 | Uberschall | AC30 | DR103 | OR120 | CrushPro120 | Savage120 | Fireball100;
  private cabinet: SimpleCabinet | FilterBankCabinet | IRCabinet | JC1202x12OpenBack | GSP2101Speaker | TwinReverb2x12OpenBack | Bassman4x10OpenBack | A1960 | B1960 | AV1960 | BV1960 | Mark1x12BlackShadowMC90 | Rectifier4x12CelestionVintage30 | Soldano4x12CelestionVintage30;

  // for export
  public static readonly Preamps = {
    JC120,
    GSP2101,
    TwinReverb,
    Bassman,
    JTM45,
    JMP,
    JCM800,
    Mark,
    Rectifier,
    SLO100,
    Studio5150,
    Uberschall,
    AC30,
    DR103,
    OR120,
    CrushPro120,
    Savage120,
    Fireball100
  } as const;

  // for export
  public static readonly Cabinets = {
    SimpleCabinet,
    FilterBankCabinet,
    IRCabinet,
    JC1202x12OpenBack,
    GSP2101Speaker,
    TwinReverb2x12OpenBack,
    Bassman4x10OpenBack,
    A1960,
    B1960,
    AV1960,
    BV1960,
    Mark1x12BlackShadowMC90,
    Rectifier4x12CelestionVintage30,
    Soldano4x12CelestionVintage30
  } as const;

  /**
  * This static method creates instance of `Float32Array` for `WaveShaperNode`.
  * @param {number} level This argument is preamp effect level.
  * @param {number} numberOfSamples This argument is curve size.
  * @return {Float32Array|null} Return value is `WaveShaperNode`'s 'curve'.
  */
  public static createCurve(level: number, numberOfSamples: number): PreampCurve {
    const index = Math.trunc((numberOfSamples - 1) / 2);

    const curves = new Float32Array(numberOfSamples);

    const d = (10 ** ((level / 5.0) - 1.0)) - 0.1;
    const c = (d / 5.0) + 1.0;

    let peak = 0.4;

    if (c === 1) {
      peak = 1.0;
    } else if ((c > 1) && (c < 1.04)) {
      peak = (-15.5 * c) + 16.52;
    }

    for (let i = 0; i < index; i++) {
      curves[index + i] = peak * (+1 - (c ** -i) + (i * (c ** -index)) / index);
      curves[index - i] = peak * (-1 + (c ** -i) - (i * (c ** -index)) / index);
    }

    curves[index] = 0;

    return curves;
  }

  /**
   * @param {AudioContext} context This argument is in order to use Web Audio API.
   */
  constructor(context: AudioContext) {
    super(context);

    this.preamp  = new JMP(context);
    this.cabinet = new SimpleCabinet(context);

    // `AmpSimulator` is not connected by default
    this.deactivate();
  }

  /** @override */
  public override connect(): GainNode {
    this.input.disconnect(0);

    if (this.isActive) {
      // Effect ON

      // Create connections
      this.preamp.connect();
      this.cabinet.connect();

      // GainNode (INPUT) -> Preamplifier -> Cabinet -> GainNode (Output)
      this.input.connect(this.preamp.INPUT);
      this.preamp.OUTPUT.connect(this.cabinet.INPUT);
      this.cabinet.OUTPUT.connect(this.output);
    } else {
      // Effect OFF

      // GainNode (Input) -> GainNode (Output)
      this.input.connect(this.output);
    }

    return this.output;
  }

  /**
   * This method gets or sets parameters for Amp Simulator
   * This method is overloaded for type interface and type check.
   * @param {keyof AmpSimulatorParams|AmpSimulatorParams} params This argument is string if getter. Otherwise, setter.
   * @return {AmpSimulatorParams[keyof AmpSimulatorParams]|AmpSimulator} Return value is parameter for Amp Simulator if getter.
   *     Otherwise, return value is for method chain.
   */
  public param(params: 'state'): boolean;
  public param(params: 'type'): PreampType;  // for compatible
  public param(params: 'preampType'): PreampType;
  public param(params: 'cabinetType'): CabinetType;
  public param(params: 'preamp'): AmpSimulatorParams['preamp'];
  public param(params: 'cabinet'): AmpSimulatorParams['cabinet'];
  public param(params: AmpSimulatorParams): AmpSimulator;
  public param(params: keyof AmpSimulatorParams | AmpSimulatorParams): AmpSimulatorParams[keyof AmpSimulatorParams] | AmpSimulator {
    if (typeof params === 'string') {
      switch (params) {
        case 'state': {
          return this.isActive;
        }

        // for compatible
        case 'type': {
          return this.preampType;
        }

        case 'preampType': {
          return this.preampType;
        }

        case 'cabinetType': {
          return this.cabinetType;
        }

        case 'preamp': {
          return this.preamp.params();
        }

        case 'cabinet': {
          return this.cabinet.params();
        }
      }
    }

    for (const [key, value] of Object.entries(params)) {
      switch (key) {
        case 'state': {
          if (typeof value === 'boolean') {
            if (value) {
              this.activate();
              this.preamp.activate();
              this.cabinet.activate();
            } else {
              this.deactivate();
              this.preamp.deactivate();
              this.cabinet.deactivate();
            }
          }

          break;
        }

        // for compatible
        case 'type': {
          if (typeof value === 'string') {
            switch (value) {
              case 'jc-120': {
                this.preampType = 'jc-120';
                this.preamp     = new JC120(this.context);

                break;
              }

              case 'gsp2101': {
                this.preampType = 'gsp2101';
                this.preamp     = new GSP2101(this.context);

                break;
              }

              case 'twin': {
                this.preampType = 'twin';
                this.preamp     = new TwinReverb(this.context);

                break;
              }

              case 'bassman': {
                this.preampType = 'bassman';
                this.preamp     = new Bassman(this.context);

                break;
              }

              case 'jtm45': {
                this.preampType = 'jtm45';
                this.preamp     = new JTM45(this.context);

                break;
              }

              case 'jmp': {
                this.preampType = 'jmp';
                this.preamp     = new JMP(this.context);

                break;
              }

              case 'jcm800': {
                this.preampType = 'jcm800';
                this.preamp     = new JCM800(this.context);

                break;
              }

              case 'mark': {
                this.preampType = 'mark';
                this.preamp     = new Mark(this.context);

                break;
              }

              case 'rectifier': {
                this.preampType = 'rectifier';
                this.preamp     = new Rectifier(this.context);

                break;
              }

              case 'slo-100': {
                this.preampType = 'slo-100';
                this.preamp     = new SLO100(this.context);

                break;
              }

              case '5150': {
                this.preampType = '5150';
                this.preamp     = new Studio5150(this.context);

                break;
              }

              case 'uberschall': {
                this.preampType = 'uberschall';
                this.preamp     = new Uberschall(this.context);

                break;
              }

              case 'ac30': {
                this.preampType = 'ac30';
                this.preamp     = new AC30(this.context);

                break;
              }

              case 'dr103': {
                this.preampType = 'dr103';
                this.preamp     = new DR103(this.context);

                break;
              }

              case 'or120': {
                this.preampType = 'or120';
                this.preamp     = new OR120(this.context);

                break;
              }

              case 'pro120': {
                this.preampType = 'pro120';
                this.preamp     = new CrushPro120(this.context);

                break;
              }

              case 'savage120': {
                this.preampType = 'savage120';
                this.preamp     = new Savage120(this.context);

                break;
              }

              case 'fireball100': {
                this.preampType = 'fireball100';
                this.preamp     = new Fireball100(this.context);

                break;
              }
            }

            this.connect();
          }

          break;
        }

        case 'preampType': {
          if (typeof value === 'string') {
            switch (value) {
              case 'jc-120': {
                this.preampType = 'jc-120';
                this.preamp     = new JC120(this.context);

                break;
              }

              case 'gsp2101': {
                this.preampType = 'gsp2101';
                this.preamp     = new GSP2101(this.context);

                break;
              }

              case 'twin': {
                this.preampType = 'twin';
                this.preamp     = new TwinReverb(this.context);

                break;
              }

              case 'bassman': {
                this.preampType = 'bassman';
                this.preamp     = new TwinReverb(this.context);

                break;
              }

              case 'jtm45': {
                this.preampType = 'jtm45';
                this.preamp     = new JTM45(this.context);

                break;
              }

              case 'jmp': {
                this.preampType = 'jmp';
                this.preamp     = new JMP(this.context);

                break;
              }

              case 'jcm800': {
                this.preampType = 'jcm800';
                this.preamp     = new JCM800(this.context);

                break;
              }

              case 'mark': {
                this.preampType = 'mark';
                this.preamp     = new Mark(this.context);

                break;
              }

              case 'rectifier': {
                this.preampType = 'rectifier';
                this.preamp     = new Rectifier(this.context);

                break;
              }

              case 'slo-100': {
                this.preampType = 'slo-100';
                this.preamp     = new SLO100(this.context);

                break;
              }

              case '5150': {
                this.preampType = '5150';
                this.preamp     = new Studio5150(this.context);

                break;
              }

              case 'uberschall': {
                this.preampType = 'uberschall';
                this.preamp     = new Uberschall(this.context);

                break;
              }

              case 'ac30': {
                this.preampType = 'ac30';
                this.preamp     = new AC30(this.context);

                break;
              }

              case 'dr103': {
                this.preampType = 'dr103';
                this.preamp     = new DR103(this.context);

                break;
              }

              case 'or120': {
                this.preampType = 'or120';
                this.preamp     = new OR120(this.context);

                break;
              }

              case 'pro120': {
                this.preampType = 'pro120';
                this.preamp     = new CrushPro120(this.context);

                break;
              }

              case 'savage120': {
                this.preampType = 'savage120';
                this.preamp     = new Savage120(this.context);

                break;
              }

              case 'fireball100': {
                this.preampType = 'fireball100';
                this.preamp     = new Fireball100(this.context);

                break;
              }
            }

            this.connect();
          }

          break;
        }

        case 'cabinetType': {
          if (typeof value === 'string') {
            switch (value) {
              case 'simple': {
                this.cabinetType = 'simple';
                this.cabinet     = new SimpleCabinet(this.context);

                break;
              }

              case 'filterbank': {
                this.cabinetType = 'filterbank';
                this.cabinet     = new FilterBankCabinet(this.context);

                break;
              }

              case 'IR': {
                this.cabinetType = 'IR';
                this.cabinet     = new IRCabinet(this.context);

                break;
              }

              case 'jc-1202x12': {
                this.cabinetType = 'jc-1202x12';
                this.cabinet     = new JC1202x12OpenBack(this.context);

                break;
              }

              case 'gsp2101speaker': {
                this.cabinetType = 'gsp2101speaker';
                this.cabinet     = new GSP2101Speaker(this.context);

                break;
              }

              case 'twin2x12': {
                this.cabinetType = 'twin2x12';
                this.cabinet     = new TwinReverb2x12OpenBack(this.context);

                break;
              }

              case 'bassman4x10': {
                this.cabinetType = 'bassman4x10';
                this.cabinet     = new Bassman4x10OpenBack(this.context);

                break;
              }

              case '1960A': {
                this.cabinetType = '1960A';
                this.cabinet     = new A1960(this.context);

                break;
              }

              case '1960B': {
                this.cabinetType = '1960B';
                this.cabinet     = new B1960(this.context);

                break;
              }

              case '1960AV': {
                this.cabinetType = '1960AV';
                this.cabinet     = new AV1960(this.context);

                break;
              }

              case '1960BV': {
                this.cabinetType = '1960BV';
                this.cabinet     = new BV1960(this.context);

                break;
              }

              case 'mark1x12': {
                this.cabinetType = 'mark1x12';
                this.cabinet     = new Mark1x12BlackShadowMC90(this.context);

                break;
              }

              case 'rectifier4x12': {
                this.cabinetType = 'rectifier4x12';
                this.cabinet     = new Rectifier4x12CelestionVintage30(this.context);

                break;
              }

              case 'soldano4x12': {
                this.cabinetType = 'soldano4x12';
                this.cabinet     = new Soldano4x12CelestionVintage30(this.context);

                break;
              }
            }

            this.connect();
          }

          break;
        }

        case 'preamp': {
          if (typeof value === 'object') {
            if (this.preamp instanceof JC120) {
              const v: JC120Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof GSP2101) {
              const v: GSP2101Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof TwinReverb) {
              const v: TwinReverbParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Bassman) {
              const v: BassmanParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof JTM45) {
              const v: JTM45Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof JMP) {
              const v: JMPParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof JCM800) {
              const v: JCM800Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Mark) {
              const v: MarkParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Rectifier) {
              const v: RectifierParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof SLO100) {
              const v: SLO100Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Studio5150) {
              const v: Studio5150Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Uberschall) {
              const v: UberschallParams = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof AC30) {
              const v: AC30Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof DR103) {
              const v: DR103Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof OR120) {
              const v: OR120Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof CrushPro120) {
              const v: CrushPro120Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Savage120) {
              const v: Savage120Params = value;

              this.preamp.param(v);
            }

            if (this.preamp instanceof Fireball100) {
              const v: Fireball100Params = value;

              this.preamp.param(v);
            }
          }

          break;
        }

        case 'cabinet': {
          if (typeof value === 'object') {
            if (this.cabinet instanceof SimpleCabinet) {
              const v: SimpleCabinetParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof FilterBankCabinet) {
              const v: FilterBankCabinetParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof IRCabinet) {
              const v: IRCabinetParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof JC1202x12OpenBack) {
              const v: JC1202x12OpenBackParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof GSP2101Speaker) {
              const v: GSP2101SpeakerParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof TwinReverb2x12OpenBack) {
              const v: TwinReverb2x12OpenBackParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof Bassman4x10OpenBack) {
              const v: Bassman4x10OpenBackParams = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof A1960) {
              const v: A1960Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof B1960) {
              const v: B1960Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof AV1960) {
              const v: AV1960Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof BV1960) {
              const v: BV1960Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof Mark1x12BlackShadowMC90) {
              const v: Mark1x12BlackShadowMC90Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof Rectifier4x12CelestionVintage30) {
              const v: Rectifier4x12CelestionVintage30Params = value;

              this.cabinet.param(v);
            }

            if (this.cabinet instanceof Soldano4x12CelestionVintage30) {
              const v: Soldano4x12CelestionVintage30Params = value;

              this.cabinet.param(v);
            }
          }

          break;
        }
      }
    }

    return this;
  }

  /** @override */
  public override params(): Required<AmpSimulatorParams> {
    return {
      state      : this.isActive,
      type       : this.preampType,  // for compatible
      preampType : this.preampType,
      cabinetType: this.cabinetType,
      preamp     : this.preamp.params(),
      cabinet    : this.cabinet.params()
    };
  }
}
