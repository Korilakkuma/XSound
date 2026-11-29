import type { Fireball100Params } from '/src/SoundModule/Effectors/Preamps/ENGL/Fireball100';

import { AudioContextMock } from '/mock/AudioContextMock';
import { Fireball100 } from '/src/SoundModule/Effectors/Preamps/ENGL/Fireball100';

describe(Fireball100.name, () => {
  const context = new AudioContextMock();

  // @ts-expect-error Because there is not Web Audio API in Jest environment (Node.js environment), mocks Web Audio API
  const fireball100 = new Fireball100(context);

  describe(fireball100.connect.name, () => {
    /* eslint-disable dot-notation */
    const originalInput  = fireball100['input'];
    const originalPreEQ  = fireball100['preEQ']['output'];
    const originalPostEQ = fireball100['postEQ']['output'];
    /* eslint-enable dot-notation */

    afterAll(() => {
      /* eslint-disable dot-notation */
      fireball100['input']            = originalInput;
      fireball100['preEQ']['output']  = originalPreEQ;
      fireball100['postEQ']['output'] = originalPostEQ;
      /* eslint-enable dot-notation */

      fireball100.deactivate();
    });

    test('should call `connect` method', () => {
      const inputConnectMock     = jest.fn();
      const inputDisconnectMock  = jest.fn();
      const preEQConnectMock     = jest.fn();
      const preEQDisconnectMock  = jest.fn();
      const postEQConnectMock    = jest.fn();
      const postEQDisconnectMock = jest.fn();

      /* eslint-disable dot-notation */
      fireball100['input'].connect               = inputConnectMock;
      fireball100['input'].disconnect            = inputDisconnectMock;
      fireball100['preEQ']['output'].connect     = preEQConnectMock;
      fireball100['preEQ']['output'].disconnect  = preEQDisconnectMock;
      fireball100['postEQ']['output'].connect    = postEQConnectMock;
      fireball100['postEQ']['output'].disconnect = postEQDisconnectMock;
      /* eslint-enable dot-notation */

      fireball100.connect();

      expect(inputConnectMock).toHaveBeenCalledTimes(1);
      expect(preEQConnectMock).toHaveBeenCalledTimes(0);
      expect(postEQConnectMock).toHaveBeenCalledTimes(0);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);

      fireball100.activate();

      expect(inputConnectMock).toHaveBeenCalledTimes(2);
      expect(preEQConnectMock).toHaveBeenCalledTimes(1);
      expect(postEQConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);
    });
  });

  describe(fireball100.param.name, () => {
    const defaultPreEQParams: Fireball100Params['pre'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      gain      : 0.5
    };

    const defaultPostEQParams: Fireball100Params['post'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      bass      : 0,
      middle    : 0,
      treble    : 0,
      presence  : 0
    };

    const defaultParams: Fireball100Params = {
      level  : 1,
      samples: 1024,
      pre    : defaultPreEQParams,
      post   : defaultPostEQParams
    };

    const preEQParams: Fireball100Params['pre'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      gain      : 0.75
    };

    const postEQParams: Fireball100Params['post'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      bass      : 10,
      middle    : -12,
      treble    : 10,
      presence  : 3
    };

    const params: Fireball100Params = {
      level  : 0.5,
      samples: 2048,
      pre    : preEQParams,
      post   : postEQParams
    };

    beforeAll(() => {
      fireball100.param(params);
    });

    afterAll(() => {
      fireball100.param(defaultParams);
    });

    // Setter
    test('should return instance of `Fireball100`', () => {
      expect(fireball100.param(params)).toBeInstanceOf(Fireball100);
    });

    // Getter
    test('should return `level`', () => {
      expect(fireball100.param('level')).toBeCloseTo(0.5, 1);
    });

    test('should return `samples`', () => {
      expect(fireball100.param('samples')).toBe(2048);
    });

    test('should return Pre-Equalizer parameters', () => {
      expect(fireball100.param('pre')).toStrictEqual(preEQParams);
    });

    test('should return Post-Equalizer parameters', () => {
      expect(fireball100.param('post')).toStrictEqual(postEQParams);
    });
  });

  describe(fireball100.params.name, () => {
    test('should return parameters for ENGL Fireball 100 preamplifier as associative array', () => {
      expect(fireball100.params()).toStrictEqual({
        state  : false,
        level  : 1,
        samples: 1024,
        pre    : fireball100.param('pre'),
        post   : fireball100.param('post')
      });
    });
  });

  describe(fireball100.activate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = fireball100.connect;

      const connectMock = jest.fn();

      fireball100.connect = connectMock;

      fireball100.activate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      fireball100.connect = originalConnect;
    });
  });

  describe(fireball100.deactivate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = fireball100.connect;

      const connectMock = jest.fn();

      fireball100.connect = connectMock;

      fireball100.deactivate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      fireball100.connect = originalConnect;
    });
  });
});
