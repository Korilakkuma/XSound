'use strict';

import type { SoundModule, SoundModuleParams, Module, ModuleName } from './SoundModule';
import type { OscillatorModuleParams, Glide, GlideParams, GlideType, Oscillator, OscillatorParams, OscillatorCustomType } from './OscillatorModule';
import type { OneshotModuleParams, OneshotSetting, OneshotSettings, OneshotErrorText } from './OneshotModule';
import type { NoiseModuleParams, NoiseType } from './NoiseModule';
import type { AudioModuleParams, AudioBufferSprite } from './AudioModule';
import type { MediaModuleParams } from './MediaModule';
import type { StreamModuleParams, MediaStreamTrackAudioSourceNode } from './StreamModule';
import type { Part, Sequence, MMLSyntaxError, Tree, TokenType, TokenMap, Token, MMLScheduleWorkerMessageEventType, MMLScheduleWorkerMessageEventData } from './MML';
import type {
  AnalyserParams,
  Domain,
  DataType,
  FFTSize,
  Visualizer,
  VisualizerParams,
  Color,
  GraphicsApi,
  Gradient,
  Gradients,
  Shape,
  Font,
  GraphicsStyles,
  SpectrumScale,
  TimeOverview,
  TimeOverviewParams,
  MouseEventTypes,
  DragMode,
  DragCallbackFunction,
  CurrentTimeStyles,
  Time,
  TimeParams,
  FFT,
  FFTParams,
  Spectrogram,
  SpectrogramParams,
  Spectrum,
  SpectrumParams,
  AmplitudeSpectrum,
  AmplitudeSpectrumParams,
  AmplitudeSpectrumUnit,
  PhaseSpectrum,
  PhaseSpectrumParams,
  PhaseSpectrumUnit
} from './SoundModule/Analyser';
import type { RecorderParams, RecordType, QuantizationBit, WaveExportType, Frame, Channel, RecorderProcessorMessageEventData } from './SoundModule/Recorder';
import type { AutopannerParams } from './SoundModule/Effectors/Autopanner';
import type { BitCrusherParams } from './SoundModule/Effectors/BitCrusher';
import type { BoosterParams, BoosterType, BoosterCurve } from './SoundModule/Effectors/Booster';
import type { ChorusParams, ChorusType } from './SoundModule/Effectors/Chorus';
import type { CompressorParams } from './SoundModule/Effectors/Compressor';
import type { DelayParams, DelayType } from './SoundModule/Effectors/Delay';
import type { DistortionParams, DistortionType, DistortionCurve } from './SoundModule/Effectors/Distortion';
import type { EnvelopeGenerator, EnvelopeGeneratorParams } from './SoundModule/Effectors/EnvelopeGenerator';
import type { EqualizerParams } from './SoundModule/Effectors/Equalizer';
import type { FilterParams } from './SoundModule/Effectors/Filter';
import type { FlangerParams, FlangerType } from './SoundModule/Effectors/Flanger';
import type { FuzzParams, FuzzType } from './SoundModule/Effectors/Fuzz';
import type { HarmonizerParams, HarmonizerType, HarmonizerMode } from './SoundModule/Effectors/Harmonizer';
import type { ListenerParams } from './SoundModule/Effectors/Listener';
import type { NoiseGateParams } from './SoundModule/Effectors/NoiseGate';
import type { NoiseSuppressorParams } from './SoundModule/Effectors/NoiseSuppressor';
import type { OverDriveParams, OverDriveType, OverDriveCurve } from './SoundModule/Effectors/OverDrive';
import type { PannerParams, Position3D } from './SoundModule/Effectors/Panner';
import type { PhaserParams, PhaserType, PhaserNumberOfStages, PhaserFilterConnectionType } from './SoundModule/Effectors/Phaser';
import type { PitchShifterParams } from './SoundModule/Effectors/PitchShifter';
import type { AmpSimulatorParams, PreampType, CabinetType, PreampCurve } from './SoundModule/Effectors/AmpSimulator';
import type { JC120, JC120Params } from './SoundModule/Effectors/Preamps/JC120';
import type { GSP2101, GSP2101Params } from './SoundModule/Effectors/Preamps/GSP2101';
import type { PreEqualizerParams as FenderPreEqualizerParams, PostFilterParams as FenderPostFilterParams, SpeakerInches as FenderSpeakerInches } from './SoundModule/Effectors/Preamps/Fender/Fender';
import type { TwinReverb, TwinReverbParams } from './SoundModule/Effectors/Preamps/Fender/TwinReverb';
import type { Bassman, BassmanParams } from './SoundModule/Effectors/Preamps/Fender/Bassman';
import type { PreEqualizerParams as MarshallPreEqualizerParams, PostEqualizerParams as MarshallPostEqualizerParams } from './SoundModule/Effectors/Preamps/Marshall/Marshall';
import type { JTM45, JTM45Params } from './SoundModule/Effectors/Preamps/Marshall/JTM45';
import type { JMP, JMPParams } from './SoundModule/Effectors/Preamps/Marshall/JMP';
import type { JCM800, JCM800Params } from './SoundModule/Effectors/Preamps/Marshall/JCM800';
import type { PreEqualizerParams as MesaBoogiePreEqualizerParams, PostEqualizerParams as MesaBoogiePostEqualizerParams } from './SoundModule/Effectors/Preamps/MesaBoogie/MesaBoogie';
import type { Mark, MarkParams } from './SoundModule/Effectors/Preamps/MesaBoogie/Mark';
import type { Rectifier, RectifierParams } from './SoundModule/Effectors/Preamps/MesaBoogie/Rectifier';
import type { SLO100, SLO100Params } from './SoundModule/Effectors/Preamps/Soldano/SLO100';
import type { Studio5150, Studio5150Params } from './SoundModule/Effectors/Preamps/Peavey/Studio5150';
import type { Uberschall, UberschallParams } from './SoundModule/Effectors/Preamps/Bogner/Uberschall';
import type { PreEqualizerParams as VOXPreEqualizerParams, PostEqualizerParams as VOXPostEqualizerParams } from './SoundModule/Effectors/Preamps/VOX/VOX';
import type { AC30, AC30Params } from './SoundModule/Effectors/Preamps/VOX/AC30';
import type { PreEqualizerParams as HiwattPreEqualizerParams, PostEqualizerParams as HiwattPostEqualizerParams } from './SoundModule/Effectors/Preamps/Hiwatt/Hiwatt';
import type { DR103, DR103Params } from './SoundModule/Effectors/Preamps/Hiwatt/DR103';
import type { PreEqualizerParams as OrangePreEqualizerParams, PostEqualizerParams as OrangePostEqualizerParams } from './SoundModule/Effectors/Preamps/Orange/Orange';
import type { OR120, OR120Params } from './SoundModule/Effectors/Preamps/Orange/OR120';
import type { CrushPro120, CrushPro120Params } from './SoundModule/Effectors/Preamps/Orange/CrushPro120';
import type { PreEqualizerParams as ENGLPreEqualizerParams, PostEqualizerParams as ENGLPostEqualizerParams } from './SoundModule/Effectors/Preamps/ENGL/ENGL';
import type { Savage120, Savage120Params } from './SoundModule/Effectors/Preamps/ENGL/Savage120';
import type { Fireball100, Fireball100Params } from './SoundModule/Effectors/Preamps/ENGL/Fireball100';
import type { SimpleCabinetParams } from './SoundModule/Effectors/Cabinets/SimpleCabinet';
import type { FilterBankCabinetParams } from './SoundModule/Effectors/Cabinets/FilterBankCabinet';
import type { IRCabinetParams } from './SoundModule/Effectors/Cabinets/IRCabinet';
import type { JC1202x12OpenBack, JC1202x12OpenBackParams } from './SoundModule/Effectors/Cabinets/Roland/JC1202x12OpenBack';
import type { GSP2101Speaker, GSP2101SpeakerParams } from './SoundModule/Effectors/Cabinets/DigiTech/GSP2101Speaker';
import type { TwinReverb2x12OpenBack, TwinReverb2x12OpenBackParams } from './SoundModule/Effectors/Cabinets/Fender/TwinReverb2x12OpenBack';
import type { Bassman4x10OpenBack, Bassman4x10OpenBackParams } from './SoundModule/Effectors/Cabinets/Fender/Bassman4x10OpenBack';
import type { A1960, A1960Params } from './SoundModule/Effectors/Cabinets/Marshall/A1960';
import type { B1960, B1960Params } from './SoundModule/Effectors/Cabinets/Marshall/B1960';
import type { AV1960, AV1960Params } from './SoundModule/Effectors/Cabinets/Marshall/AV1960';
import type { BV1960, BV1960Params } from './SoundModule/Effectors/Cabinets/Marshall/BV1960';
import type { Mark1x12BlackShadowMC90, Mark1x12BlackShadowMC90Params } from './SoundModule/Effectors/Cabinets/MesaBoogie/Mark1x12BlackShadowMC90';
import type { Rectifier4x12CelestionVintage30, Rectifier4x12CelestionVintage30Params } from './SoundModule/Effectors/Cabinets/MesaBoogie/Rectifier4x12CelestionVintage30';
import type { Soldano4x12CelestionVintage30, Soldano4x12CelestionVintage30Params } from './SoundModule/Effectors/Cabinets/Soldano/Soldano4x12CelestionVintage30';
import type { ReverbParams, ReverbErrorText } from './SoundModule/Effectors/Reverb';
import type { RingmodulatorParams } from './SoundModule/Effectors/Ringmodulator';
import type { SlicerParams, SlicerType } from './SoundModule/Effectors/Slicer';
import type { StereoParams } from './SoundModule/Effectors/Stereo';
import type { TremoloParams, TremoloType } from './SoundModule/Effectors/Tremolo';
import type { VocalCancelerParams, VocalCancelerAlgorithm } from './SoundModule/Effectors/VocalCanceler';
import type { WahParams } from './SoundModule/Effectors/Wah';
import type { PitchChar, ConvertedTime, FileEvent, FileReaderType, FileReaderErrorText, WindowFunction } from './XSound';
import type { FrozenArray, Inputs, Outputs, Parameters } from './worklet';

import './types';
import { SoundModuleProcessor } from './SoundModule';
import { OscillatorModule, OscillatorModuleProcessor } from './OscillatorModule';
import { OneshotModule, OneshotModuleProcessor } from './OneshotModule';
import { NoiseModule, NoiseModuleProcessor } from './NoiseModule';
import { AudioModule, AudioModuleProcessor } from './AudioModule';
import { MediaModule, MediaModuleProcessor } from './MediaModule';
import { StreamModule, StreamModuleProcessor } from './StreamModule';
import { ProcessorModule } from './ProcessorModule';
import { MixerModule, MixerModuleProcessor } from './MixerModule';
import { MIDI } from './MIDI';
import { MML } from './MML';
import { Analyser } from './SoundModule/Analyser';
import { Recorder, RecorderProcessor } from './SoundModule/Recorder';
import { Effector } from './SoundModule/Effectors/Effector';
import { StereoEffector } from './SoundModule/Effectors/StereoEffector';
import { AmpSimulator } from './SoundModule/Effectors/AmpSimulator';
import { Autopanner } from './SoundModule/Effectors/Autopanner';
import { BitCrusher } from './SoundModule/Effectors/BitCrusher';
import { Booster } from './SoundModule/Effectors/Booster';
import { Chorus } from './SoundModule/Effectors/Chorus';
import { Compressor } from './SoundModule/Effectors/Compressor';
import { Delay } from './SoundModule/Effectors/Delay';
import { Distortion } from './SoundModule/Effectors/Distortion';
import { Equalizer } from './SoundModule/Effectors/Equalizer';
import { Filter } from './SoundModule/Effectors/Filter';
import { Flanger } from './SoundModule/Effectors/Flanger';
import { Fuzz } from './SoundModule/Effectors/Fuzz';
import { Harmonizer } from './SoundModule/Effectors/Harmonizer';
import { Listener } from './SoundModule/Effectors/Listener';
import { NoiseGate } from './SoundModule/Effectors/NoiseGate';
import { NoiseSuppressor } from './SoundModule/Effectors/NoiseSuppressor';
import { OverDrive } from './SoundModule/Effectors/OverDrive';
import { Panner } from './SoundModule/Effectors/Panner';
import { Phaser } from './SoundModule/Effectors/Phaser';
import { PitchShifter } from './SoundModule/Effectors/PitchShifter';
import { Reverb } from './SoundModule/Effectors/Reverb';
import { Ringmodulator } from './SoundModule/Effectors/Ringmodulator';
import { Slicer } from './SoundModule/Effectors/Slicer';
import { Stereo } from './SoundModule/Effectors/Stereo';
import { Tremolo } from './SoundModule/Effectors/Tremolo';
import { VocalCanceler } from './SoundModule/Effectors/VocalCanceler';
import { Wah } from './SoundModule/Effectors/Wah';
import { NoiseGateProcessor } from './SoundModule/Effectors/AudioWorkletProcessors/NoiseGateProcessor';
import { NoiseSuppressorProcessor } from './SoundModule/Effectors/AudioWorkletProcessors/NoiseSuppressorProcessor';
import { PitchShifterProcessor } from './SoundModule/Effectors/AudioWorkletProcessors/PitchShifterProcessor';
import { VocalCancelerProcessor } from './SoundModule/Effectors/AudioWorkletProcessors/VocalCancelerProcessor';
import {
  EQUAL_TEMPERAMENT,
  FREQUENCY_RATIO,
  MIN_A,
  QUARTER_NOTE,
  HALF_UP,
  HALF_DOWN,
  DOT,
  isPitchChar,
  computeIndex,
  computeFrequency,
  computeHz,
  computePlaybackRate,
  windowFunction,
  fft,
  ifft,
  spectrum,
  toDecibels,
  fromDecibels,
  ajax,
  convertTime,
  decode,
  permission,
  requestFullscreen,
  exitFullscreen,
  read,
  drop,
  file,
  toFrequencies,
  toTextFile
} from './XSound';
import { addAudioWorklet } from './worklet';

export type Source     = OscillatorModule | OneshotModule | NoiseModule | AudioModule | MediaModule | StreamModule | ProcessorModule | MixerModule | Analyser | MIDI | MML;
export type SourceName = 'oscillator' | 'oneshot' | 'noise' | 'audio' | 'media' | 'stream' | 'processor' | 'mixer' | 'analyser' | 'midi' | 'mml';

// for legacy browsers
window.AudioContext = window.AudioContext || window.webkitAudioContext;
window.URL          = window.URL          || window.webkitURL;

const audiocontext = new AudioContext();

// Memoize instance
const sources: { [sourceName: string]: Source | null } = {
  oscillator: null,
  oneshot   : null,
  noise     : null,
  audio     : null,
  media     : null,
  stream    : null,
  processor : null,
  mixer     : null,
  analyser  : null,
  midi      : null,
  mml       : null
};

const promise = Promise
  .all([
    addAudioWorklet(audiocontext, SoundModuleProcessor),
    addAudioWorklet(audiocontext, RecorderProcessor),
    addAudioWorklet(audiocontext, OscillatorModuleProcessor),
    addAudioWorklet(audiocontext, OneshotModuleProcessor),
    addAudioWorklet(audiocontext, NoiseModuleProcessor),
    addAudioWorklet(audiocontext, AudioModuleProcessor),
    addAudioWorklet(audiocontext, MediaModuleProcessor),
    addAudioWorklet(audiocontext, StreamModuleProcessor),
    addAudioWorklet(audiocontext, MixerModuleProcessor),
    addAudioWorklet(audiocontext, NoiseGateProcessor),
    addAudioWorklet(audiocontext, NoiseSuppressorProcessor),
    addAudioWorklet(audiocontext, PitchShifterProcessor),
    addAudioWorklet(audiocontext, VocalCancelerProcessor)
  ])
  .then(() => {
    sources.oscillator = new OscillatorModule(audiocontext);
    sources.oneshot    = new OneshotModule(audiocontext);
    sources.noise      = new NoiseModule(audiocontext);
    sources.audio      = new AudioModule(audiocontext);
    sources.media      = new MediaModule(audiocontext);
    sources.stream     = new StreamModule(audiocontext);
    sources.processor  = new ProcessorModule(audiocontext);
    sources.mixer      = new MixerModule(audiocontext);
    sources.analyser   = new Analyser(audiocontext);
    sources.midi       = new MIDI();
    sources.mml        = new MML();

    return sources;
  })
  .catch((error: Error) => {
    return error;
  });

/**
 * This function gets instance of `Source`.
 * This functions is overloaded for type interface and type check.
 * @param {SourceName|string} sourceName This argument selects instance for sound source.
 * @return {Source|null}
 */
function XSound(sourceName: 'oscillator'): OscillatorModule;
function XSound(sourceName: 'oneshot'): OneshotModule;
function XSound(sourceName: 'noise'): NoiseModule;
function XSound(sourceName: 'audio'): AudioModule;
function XSound(sourceName: 'media'): MediaModule;
function XSound(sourceName: 'stream'): StreamModule;
function XSound(sourceName: 'processor'): ProcessorModule;
function XSound(sourceName: 'mixer'): MixerModule;
function XSound(sourceName: 'analyser'): Analyser;
function XSound(sourceName: 'midi'): MIDI;
function XSound(sourceName: 'mml'): MML;
function XSound(sourceName: string): Source | null {
  switch (sourceName) {
    case 'oscillator': {
      return sources.oscillator;
    }

    case 'oneshot': {
      return sources.oneshot;
    }

    case 'noise': {
      return sources.noise;
    }

    case 'audio': {
      return sources.audio;
    }

    case 'media': {
      return sources.media;
    }

    case 'stream': {
      return sources.stream;
    }

    case 'processor': {
      return sources.processor;
    }

    case 'mixer': {
      return sources.mixer;
    }

    case 'analyser': {
      return sources.analyser;
    }

    case 'midi': {
      return sources.midi;
    }

    case 'mml': {
      return sources.mml;
    }

    default: {
      return null;
    }
  }
}

/**
 * Class (Static) properties
 */
XSound.SAMPLE_RATE         = audiocontext.sampleRate;
XSound.EQUAL_TEMPERAMENT   = EQUAL_TEMPERAMENT;
XSound.FREQUENCY_RATIO     = FREQUENCY_RATIO;
XSound.MIN_A               = MIN_A;
XSound.QUARTER_NOT         = QUARTER_NOTE;
XSound.HALF_UP             = HALF_UP;
XSound.HALF_DOWN           = HALF_DOWN;
XSound.DOT                 = DOT;
XSound.isPitchChar         = isPitchChar;
XSound.computeIndex        = computeIndex;
XSound.computeHz           = computeHz;
XSound.computeFrequency    = computeFrequency;
XSound.computePlaybackRate = computePlaybackRate;
XSound.windowFunction      = windowFunction;
XSound.fft                 = fft;
XSound.ifft                = ifft;
XSound.spectrum            = spectrum;
XSound.toDecibels          = toDecibels;
XSound.fromDecibels        = fromDecibels;
XSound.ajax                = ajax;
XSound.convertTime         = convertTime;
XSound.decode              = decode;
XSound.permission          = permission;
XSound.requestFullscreen   = requestFullscreen;
XSound.exitFullscreen      = exitFullscreen;
XSound.read                = read;
XSound.drop                = drop;
XSound.file                = file;
XSound.toFrequencies       = toFrequencies;
XSound.toTextFile          = toTextFile;

// Export classes
XSound.Analyser = Analyser;
XSound.Recorder = Recorder;

XSound.Effector        = Effector;
XSound.StereoEffector  = StereoEffector;
XSound.Autopanner      = Autopanner;
XSound.BitCrusher      = BitCrusher;
XSound.Booster         = Booster;
XSound.Chorus          = Chorus;
XSound.Compressor      = Compressor;
XSound.Delay           = Delay;
XSound.Distortion      = Distortion;
XSound.Equalizer       = Equalizer;
XSound.Filter          = Filter;
XSound.Flanger         = Flanger;
XSound.Fuzz            = Fuzz;
XSound.Harmonizer      = Harmonizer;
XSound.Listener        = Listener;
XSound.NoiseGate       = NoiseGate;
XSound.NoiseSuppressor = NoiseSuppressor;
XSound.OverDrive       = OverDrive;
XSound.Panner          = Panner;
XSound.Phaser          = Phaser;
XSound.PitchShifter    = PitchShifter;
XSound.AmpSimulator    = AmpSimulator;
XSound.Reverb          = Reverb;
XSound.Ringmodulator   = Ringmodulator;
XSound.Slicer          = Slicer;
XSound.Stereo          = Stereo;
XSound.Tremolo         = Tremolo;
XSound.VocalCanceler   = VocalCanceler;
XSound.Wah             = Wah;

/**
 * This class (static) method changes `AudioContextState` to 'running'.
 * Initial state is 'suspended' by Autoplay Policy.
 * Therefore, this method must be invoked by user gestures.
 * @return {Promise<void>} Return value is `Promise`.
 */
XSound.setup = (): Promise<void> => {
  if (audiocontext.state !== 'running') {
    return audiocontext.resume();
  }

  return Promise.resolve();
};

/**
 * This class (static) method returns `Promise` that waits instantiating `AudioWorkletProcessor`s.
 * @return {Promise<Source|null|Error>} Return value is `Promise`.
 */
XSound.promise = (): Promise<typeof sources | Error> => {
  return promise;
};

/**
 * This class (static) method returns closure that gets cloned instance of `Source`.
 * @return {function}
 */
XSound.clone = (): typeof ClonedXSound => {
  const clonedSources: { [sourceName: string]: Source | null } = {
    oscillator: null,
    oneshot   : null,
    noise     : null,
    audio     : null,
    media     : null,
    stream    : null,
    processor : null,
    mixer     : null,
    analyser  : null,
    midi      : null,
    mml       : null
  };

  function ClonedXSound(sourceName: 'oscillator'): OscillatorModule;
  function ClonedXSound(sourceName: 'oneshot'): OneshotModule;
  function ClonedXSound(sourceName: 'noise'): NoiseModule;
  function ClonedXSound(sourceName: 'audio'): AudioModule;
  function ClonedXSound(sourceName: 'media'): MediaModule;
  function ClonedXSound(sourceName: 'stream'): StreamModule;
  function ClonedXSound(sourceName: 'processor'): ProcessorModule;
  function ClonedXSound(sourceName: 'mixer'): MixerModule;
  function ClonedXSound(sourceName: 'analyser'): Analyser;
  function ClonedXSound(sourceName: 'midi'): MIDI;
  function ClonedXSound(sourceName: 'mml'): MML;
  function ClonedXSound(sourceName: string): Source | null {
    switch (sourceName) {
      case 'oscillator': {
        return clonedSources.oscillator;
      }

      case 'oneshot': {
        return clonedSources.oneshot;
      }

      case 'noise': {
        return clonedSources.noise;
      }

      case 'audio': {
        return clonedSources.audio;
      }

      case 'media': {
        return clonedSources.media;
      }

      case 'stream': {
        return clonedSources.stream;
      }

      case 'processor': {
        return clonedSources.processor;
      }

      case 'mixer': {
        return clonedSources.mixer;
      }

      case 'analyser': {
        return clonedSources.analyser;
      }

      case 'midi': {
        return clonedSources.midi;
      }

      case 'mml': {
        return clonedSources.mml;
      }

      default: {
        return null;
      }
    }
  }

  ClonedXSound.free = (unusedSources: Source[]): void => {
    for (const unusedSource of unusedSources) {
      // Already deleted ?
      if (unusedSource === null) {
        continue;
      }

      Object.entries(clonedSources).forEach(([sourceName, clonedSource]: [string, Source | null]) => {
        if (unusedSource === clonedSource) {
          clonedSources[sourceName] = null;
        }
      });
    }
  };

  clonedSources.oscillator = new OscillatorModule(audiocontext);
  clonedSources.oneshot    = new OneshotModule(audiocontext);
  clonedSources.noise      = new NoiseModule(audiocontext);
  clonedSources.audio      = new AudioModule(audiocontext);
  clonedSources.media      = new MediaModule(audiocontext);
  clonedSources.stream     = new StreamModule(audiocontext);
  clonedSources.processor  = new ProcessorModule(audiocontext);
  clonedSources.mixer      = new MixerModule(audiocontext);
  clonedSources.analyser   = new Analyser(audiocontext);
  clonedSources.midi       = new MIDI();
  clonedSources.mml        = new MML();

  // Closure
  return ClonedXSound;
};

/**
 * This class (static) method releases memory of unused instances.
 * @param {Array<Source>} unusedSources This argument is array that contains unused instance of `Source`.
 */
XSound.free = (unusedSources: Source[]): void => {
  for (const unusedSource of unusedSources) {
    // Already deleted ?
    if (unusedSource === null) {
      continue;
    }

    Object.entries(sources).forEach(([sourceName, memoizedSource]: [string, Source | null]) => {
      if (unusedSource === memoizedSource) {
        sources[sourceName] = null;  // Release heap
      }
    });
  }
};

/**
 * This method deletes `XSound` function as global object.
 * @param {boolean} deep This argument selects whether deleting both of global objects.
 *     If this value is `true`, both of global objects are deleted.
 * @return {XSound}
 */
XSound.noConflict = (deep: boolean): typeof XSound => {
  if (window.X === XSound) {
    window.X = undefined;
  }

  // both of global objects are removed ?
  if (deep && (window.XSound === XSound)) {
    window.XSound = undefined;
  }

  return XSound;
};

/**
 * This class (static) method gets instance of `AudioContext`.
 * @return {AudioContext}
 */
XSound.get = (): AudioContext => {
  return audiocontext;
};

/**
 * This class (static) method gets elapsed time from creating instance of `AudioContext`.
 * @return {number}
 */
XSound.getCurrentTime = (): number => {
  return audiocontext.currentTime;
};

const setup = (event: MouseEvent | TouchEvent): void => {
  event.stopImmediatePropagation();

  XSound
    .setup()
    .finally(() => {
      document.removeEventListener('mousedown',  setup, false);
      document.removeEventListener('touchstart', setup, false);
    });
};

document.addEventListener('mousedown',  setup, false);
document.addEventListener('touchstart', setup, false);

export type {
  SoundModule,
  SoundModuleParams,
  SoundModuleProcessor,
  Module,
  ModuleName,
  OscillatorModule,
  OscillatorModuleParams,
  Glide,
  GlideParams,
  GlideType,
  Oscillator,
  OscillatorParams,
  OscillatorCustomType,
  OscillatorModuleProcessor,
  OneshotModule,
  OneshotModuleParams,
  OneshotSetting,
  OneshotSettings,
  OneshotErrorText,
  OneshotModuleProcessor,
  NoiseModule,
  NoiseModuleParams,
  NoiseType,
  NoiseModuleProcessor,
  AudioModule,
  AudioModuleParams,
  AudioBufferSprite,
  AudioModuleProcessor,
  MediaModule,
  MediaModuleParams,
  MediaModuleProcessor,
  StreamModule,
  StreamModuleParams,
  StreamModuleProcessor,
  MediaStreamTrackAudioSourceNode,
  ProcessorModule,
  MixerModule,
  MixerModuleProcessor,
  MIDI,
  MML,
  Part,
  Sequence,
  MMLSyntaxError,
  Tree,
  TokenType,
  TokenMap,
  Token,
  MMLScheduleWorkerMessageEventType,
  MMLScheduleWorkerMessageEventData,
  Analyser,
  AnalyserParams,
  Domain,
  DataType,
  FFTSize,
  Color,
  Visualizer,
  VisualizerParams,
  GraphicsApi,
  Gradient,
  Gradients,
  Shape,
  Font,
  GraphicsStyles,
  SpectrumScale,
  TimeOverview,
  TimeOverviewParams,
  MouseEventTypes,
  DragMode,
  DragCallbackFunction,
  CurrentTimeStyles,
  Time,
  TimeParams,
  FFT,
  FFTParams,
  Spectrogram,
  SpectrogramParams,
  Spectrum,
  SpectrumParams,
  AmplitudeSpectrum,
  AmplitudeSpectrumParams,
  AmplitudeSpectrumUnit,
  PhaseSpectrum,
  PhaseSpectrumParams,
  PhaseSpectrumUnit,
  Recorder,
  RecorderParams,
  RecordType,
  QuantizationBit,
  WaveExportType,
  Frame,
  Channel,
  RecorderProcessor,
  RecorderProcessorMessageEventData,
  Effector,
  StereoEffector,
  Autopanner,
  AutopannerParams,
  BitCrusher,
  BitCrusherParams,
  Booster,
  BoosterParams,
  BoosterType,
  BoosterCurve,
  Chorus,
  ChorusParams,
  ChorusType,
  Compressor,
  CompressorParams,
  Delay,
  DelayParams,
  DelayType,
  Distortion,
  DistortionParams,
  DistortionType,
  DistortionCurve,
  EnvelopeGenerator,
  EnvelopeGeneratorParams,
  Equalizer,
  EqualizerParams,
  Filter,
  FilterParams,
  Flanger,
  FlangerParams,
  FlangerType,
  Fuzz,
  FuzzParams,
  FuzzType,
  Harmonizer,
  HarmonizerParams,
  HarmonizerType,
  HarmonizerMode,
  Listener,
  ListenerParams,
  NoiseGate,
  NoiseGateParams,
  NoiseGateProcessor,
  NoiseSuppressor,
  NoiseSuppressorParams,
  NoiseSuppressorProcessor,
  OverDrive,
  OverDriveParams,
  OverDriveType,
  OverDriveCurve,
  Panner,
  PannerParams,
  Position3D,
  Phaser,
  PhaserParams,
  PhaserType,
  PhaserNumberOfStages,
  PhaserFilterConnectionType,
  PitchShifter,
  PitchShifterParams,
  PitchShifterProcessor,
  AmpSimulator,
  AmpSimulatorParams,
  PreampType,
  CabinetType,
  PreampCurve,
  JC120,
  JC120Params,
  GSP2101,
  GSP2101Params,
  FenderPreEqualizerParams,
  FenderPostFilterParams,
  FenderSpeakerInches,
  TwinReverb,
  TwinReverbParams,
  Bassman,
  BassmanParams,
  MarshallPreEqualizerParams,
  MarshallPostEqualizerParams,
  JTM45,
  JTM45Params,
  JMP,
  JMPParams,
  JCM800,
  JCM800Params,
  MesaBoogiePreEqualizerParams,
  MesaBoogiePostEqualizerParams,
  Mark,
  MarkParams,
  Rectifier,
  RectifierParams,
  SLO100,
  SLO100Params,
  Studio5150,
  Studio5150Params,
  Uberschall,
  UberschallParams,
  VOXPreEqualizerParams,
  VOXPostEqualizerParams,
  AC30,
  AC30Params,
  HiwattPreEqualizerParams,
  HiwattPostEqualizerParams,
  DR103,
  DR103Params,
  OrangePreEqualizerParams,
  OrangePostEqualizerParams,
  OR120,
  OR120Params,
  CrushPro120,
  CrushPro120Params,
  ENGLPreEqualizerParams,
  ENGLPostEqualizerParams,
  Savage120,
  Savage120Params,
  Fireball100,
  Fireball100Params,
  SimpleCabinetParams,
  FilterBankCabinetParams,
  IRCabinetParams,
  JC1202x12OpenBack,
  JC1202x12OpenBackParams,
  GSP2101Speaker,
  GSP2101SpeakerParams,
  TwinReverb2x12OpenBack,
  TwinReverb2x12OpenBackParams,
  Bassman4x10OpenBack,
  Bassman4x10OpenBackParams,
  A1960,
  A1960Params,
  B1960,
  B1960Params,
  AV1960,
  AV1960Params,
  BV1960,
  BV1960Params,
  Mark1x12BlackShadowMC90,
  Mark1x12BlackShadowMC90Params,
  Rectifier4x12CelestionVintage30,
  Rectifier4x12CelestionVintage30Params,
  Soldano4x12CelestionVintage30,
  Soldano4x12CelestionVintage30Params,
  Reverb,
  ReverbParams,
  ReverbErrorText,
  Ringmodulator,
  RingmodulatorParams,
  Slicer,
  SlicerParams,
  SlicerType,
  Stereo,
  StereoParams,
  Tremolo,
  TremoloParams,
  TremoloType,
  VocalCanceler,
  VocalCancelerParams,
  VocalCancelerAlgorithm,
  VocalCancelerProcessor,
  Wah,
  WahParams,
  PitchChar,
  ConvertedTime,
  FileEvent,
  FileReaderType,
  FileReaderErrorText,
  WindowFunction,
  FrozenArray,
  Inputs,
  Outputs,
  Parameters
};

export { XSound, XSound as X };
