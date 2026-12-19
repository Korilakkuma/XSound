import type { Rectifier4x12CelestionVintage30Params } from '/src/SoundModule/Effectors/Cabinets/MesaBoogie/Rectifier4x12CelestionVintage30';

import { AudioContextMock } from '/mock/AudioContextMock';
import { Rectifier4x12CelestionVintage30 } from '/src/SoundModule/Effectors/Cabinets/MesaBoogie/Rectifier4x12CelestionVintage30';
import { FilterBankCabinet } from '/src/SoundModule/Effectors/Cabinets/FilterBankCabinet';

describe(Rectifier4x12CelestionVintage30.name, () => {
  const context = new AudioContextMock();

  // @ts-expect-error Because there is not Web Audio API in Jest environment (Node.js environment), mocks Web Audio API
  const cabinet = new Rectifier4x12CelestionVintage30(context);

  describe(cabinet.connect.name, () => {
    /* eslint-disable dot-notation */
    const originalInput      = cabinet['input'];
    const originalNotch      = cabinet['notch'];
    const originalpreTone    = cabinet['preTone'];
    const originalpostTone   = cabinet['postTone'];
    const originalpreBass    = cabinet['preBass'];
    const originalpostBass   = cabinet['postBass'];
    const originalpostMiddle = cabinet['postMiddle'];
    const originalpostTreble = cabinet['postTreble'];
    /* eslint-enable dot-notation */

    afterAll(() => {
      /* eslint-disable dot-notation */
      cabinet['input']      = originalInput;
      cabinet['notch']      = originalNotch;
      cabinet['preTone']    = originalpreTone;
      cabinet['postTone']   = originalpostTone;
      cabinet['preBass']    = originalpreBass;
      cabinet['postBass']   = originalpostBass;
      cabinet['postMiddle'] = originalpostMiddle;
      cabinet['postTreble'] = originalpostTreble;
      /* eslint-enable dot-notation */

      cabinet.deactivate();
    });

    test('should call `connect` method', () => {
      const inputConnectMock         = jest.fn();
      const inputDisconnectMock      = jest.fn();
      const notchConnectMock         = jest.fn();
      const notchDisconnectMock      = jest.fn();
      const preToneConnectMock       = jest.fn();
      const preToneDisconnectMock    = jest.fn();
      const postToneConnectMock      = jest.fn();
      const postToneDisconnectMock   = jest.fn();
      const preBassConnectMock       = jest.fn();
      const preBassDisconnectMock    = jest.fn();
      const postBassConnectMock      = jest.fn();
      const postBassDisconnectMock   = jest.fn();
      const postMiddleConnectMock    = jest.fn();
      const postMiddleDisconnectMock = jest.fn();
      const postTrebleConnectMock    = jest.fn();
      const postTrebleDisconnectMock = jest.fn();

      /* eslint-disable dot-notation */
      cabinet['input'].connect         = inputConnectMock;
      cabinet['input'].disconnect      = inputDisconnectMock;
      cabinet['notch'].connect         = notchConnectMock;
      cabinet['notch'].disconnect      = notchDisconnectMock;
      cabinet['preTone'].connect       = preToneConnectMock;
      cabinet['preTone'].disconnect    = preToneDisconnectMock;
      cabinet['postTone'].connect      = postToneConnectMock;
      cabinet['postTone'].disconnect   = postToneDisconnectMock;
      cabinet['preBass'].connect       = preBassConnectMock;
      cabinet['preBass'].disconnect    = preBassDisconnectMock;
      cabinet['postBass'].connect      = postBassConnectMock;
      cabinet['postBass'].disconnect   = postBassDisconnectMock;
      cabinet['postMiddle'].connect    = postMiddleConnectMock;
      cabinet['postMiddle'].disconnect = postMiddleDisconnectMock;
      cabinet['postTreble'].connect    = postTrebleConnectMock;
      cabinet['postTreble'].disconnect = postTrebleDisconnectMock;
      /* eslint-enable dot-notation */

      cabinet.connect();

      expect(inputConnectMock).toHaveBeenCalledTimes(1);
      expect(notchConnectMock).toHaveBeenCalledTimes(1);
      expect(preToneConnectMock).toHaveBeenCalledTimes(1);
      expect(postToneConnectMock).toHaveBeenCalledTimes(1);
      expect(preBassConnectMock).toHaveBeenCalledTimes(1);
      expect(postBassConnectMock).toHaveBeenCalledTimes(1);
      expect(postMiddleConnectMock).toHaveBeenCalledTimes(1);
      expect(postTrebleConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(1);
      expect(notchDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preToneDisconnectMock).toHaveBeenCalledTimes(1);
      expect(postToneDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preBassDisconnectMock).toHaveBeenCalledTimes(1);
      expect(postBassDisconnectMock).toHaveBeenCalledTimes(1);
      expect(postMiddleDisconnectMock).toHaveBeenCalledTimes(1);
      expect(postTrebleDisconnectMock).toHaveBeenCalledTimes(1);

      cabinet.deactivate();

      expect(inputConnectMock).toHaveBeenCalledTimes(2);
      expect(notchConnectMock).toHaveBeenCalledTimes(1);
      expect(preToneConnectMock).toHaveBeenCalledTimes(1);
      expect(postToneConnectMock).toHaveBeenCalledTimes(1);
      expect(preBassConnectMock).toHaveBeenCalledTimes(1);
      expect(postBassConnectMock).toHaveBeenCalledTimes(1);
      expect(postMiddleConnectMock).toHaveBeenCalledTimes(1);
      expect(postTrebleConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(2);
      expect(notchDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preToneDisconnectMock).toHaveBeenCalledTimes(2);
      expect(postToneDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preBassDisconnectMock).toHaveBeenCalledTimes(2);
      expect(postBassDisconnectMock).toHaveBeenCalledTimes(2);
      expect(postMiddleDisconnectMock).toHaveBeenCalledTimes(2);
      expect(postTrebleDisconnectMock).toHaveBeenCalledTimes(2);
    });
  });

  describe(cabinet.param.name, () => {
    const defaultParams: Rectifier4x12CelestionVintage30Params = {
      state: true
    };

    const params: Rectifier4x12CelestionVintage30Params = {
      state: false
    };

    beforeAll(() => {
      cabinet.param(params);
    });

    afterAll(() => {
      cabinet.param(defaultParams);
    });

    // Setter
    test('should return instance of `Rectifier4x12CelestionVintage30`', () => {
      expect(cabinet.param(params)).toBeInstanceOf(Rectifier4x12CelestionVintage30);
    });

    // Getter
    test('should return `state`', () => {
      expect(cabinet.param('state')).toBe(false);
    });
  });

  describe(cabinet.params.name, () => {
    test('should return parameters for Mesa/Boogie Rectifier 4x12 Celestion Vintage 30 as associative array', () => {
      expect(cabinet.params()).toStrictEqual({
        state: true,
        ...FilterBankCabinet.FilterBankPresets.Rectifier4x12CelestionVintage30
      });
    });
  });

  describe(cabinet.activate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = cabinet.connect;

      const connectMock = jest.fn();

      cabinet.connect = connectMock;

      cabinet.activate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      cabinet.connect = originalConnect;
    });
  });

  describe(cabinet.deactivate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = cabinet.connect;

      const connectMock = jest.fn();

      cabinet.connect = connectMock;

      cabinet.deactivate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      cabinet.connect = originalConnect;
    });
  });
});
