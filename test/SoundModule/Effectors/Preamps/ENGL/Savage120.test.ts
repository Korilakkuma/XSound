import type { Savage120Params } from '/src/SoundModule/Effectors/Preamps/ENGL/Savage120';

import { AudioContextMock } from '/mock/AudioContextMock';
import { Savage120 } from '/src/SoundModule/Effectors/Preamps/ENGL/Savage120';

describe(Savage120.name, () => {
  const context = new AudioContextMock();

  // @ts-expect-error Because there is not Web Audio API in Jest environment (Node.js environment), mocks Web Audio API
  const savage120 = new Savage120(context);

  describe(savage120.connect.name, () => {
    /* eslint-disable dot-notation */
    const originalInput  = savage120['input'];
    const originalPreEQ  = savage120['preEQ']['output'];
    const originalPostEQ = savage120['postEQ']['output'];
    /* eslint-enable dot-notation */

    afterAll(() => {
      /* eslint-disable dot-notation */
      savage120['input']            = originalInput;
      savage120['preEQ']['output']  = originalPreEQ;
      savage120['postEQ']['output'] = originalPostEQ;
      /* eslint-enable dot-notation */

      savage120.deactivate();
    });

    test('should call `connect` method', () => {
      const inputConnectMock     = jest.fn();
      const inputDisconnectMock  = jest.fn();
      const preEQConnectMock     = jest.fn();
      const preEQDisconnectMock  = jest.fn();
      const postEQConnectMock    = jest.fn();
      const postEQDisconnectMock = jest.fn();

      /* eslint-disable dot-notation */
      savage120['input'].connect               = inputConnectMock;
      savage120['input'].disconnect            = inputDisconnectMock;
      savage120['preEQ']['output'].connect     = preEQConnectMock;
      savage120['preEQ']['output'].disconnect  = preEQDisconnectMock;
      savage120['postEQ']['output'].connect    = postEQConnectMock;
      savage120['postEQ']['output'].disconnect = postEQDisconnectMock;
      /* eslint-enable dot-notation */

      savage120.connect();

      expect(inputConnectMock).toHaveBeenCalledTimes(1);
      expect(preEQConnectMock).toHaveBeenCalledTimes(0);
      expect(postEQConnectMock).toHaveBeenCalledTimes(0);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);

      savage120.activate();

      expect(inputConnectMock).toHaveBeenCalledTimes(2);
      expect(preEQConnectMock).toHaveBeenCalledTimes(1);
      expect(postEQConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);
    });
  });

  describe(savage120.param.name, () => {
    const defaultPreEQParams: Savage120Params['pre'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      gain      : 0.5
    };

    const defaultPostEQParams: Savage120Params['post'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      bass      : 0,
      middle    : 0,
      treble    : 0,
      presence  : 0
    };

    const defaultParams: Savage120Params = {
      level  : 1,
      samples: 1024,
      pre    : defaultPreEQParams,
      post   : defaultPostEQParams
    };

    const preEQParams: Savage120Params['pre'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      gain      : 0.75
    };

    const postEQParams: Savage120Params['post'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      bass      : 10,
      middle    : -12,
      treble    : 10,
      presence  : 3
    };

    const params: Savage120Params = {
      level  : 0.5,
      samples: 2048,
      pre    : preEQParams,
      post   : postEQParams
    };

    beforeAll(() => {
      savage120.param(params);
    });

    afterAll(() => {
      savage120.param(defaultParams);
    });

    // Setter
    test('should return instance of `Savage120`', () => {
      expect(savage120.param(params)).toBeInstanceOf(Savage120);
    });

    // Getter
    test('should return `level`', () => {
      expect(savage120.param('level')).toBeCloseTo(0.5, 1);
    });

    test('should return `samples`', () => {
      expect(savage120.param('samples')).toBe(2048);
    });

    test('should return Pre-Equalizer parameters', () => {
      expect(savage120.param('pre')).toStrictEqual(preEQParams);
    });

    test('should return Post-Equalizer parameters', () => {
      expect(savage120.param('post')).toStrictEqual(postEQParams);
    });
  });

  describe(savage120.params.name, () => {
    test('should return parameters for ENGL Savage 120 preamplifier as associative array', () => {
      expect(savage120.params()).toStrictEqual({
        state  : false,
        level  : 1,
        samples: 1024,
        pre    : savage120.param('pre'),
        post   : savage120.param('post')
      });
    });
  });

  describe(savage120.activate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = savage120.connect;

      const connectMock = jest.fn();

      savage120.connect = connectMock;

      savage120.activate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      savage120.connect = originalConnect;
    });
  });

  describe(savage120.deactivate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = savage120.connect;

      const connectMock = jest.fn();

      savage120.connect = connectMock;

      savage120.deactivate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      savage120.connect = originalConnect;
    });
  });
});
