import type { OR120Params } from '/src/SoundModule/Effectors/Preamps/Orange/OR120';

import { AudioContextMock } from '/mock/AudioContextMock';
import { OR120 } from '/src/SoundModule/Effectors/Preamps/Orange/OR120';

describe(OR120.name, () => {
  const context = new AudioContextMock();

  // @ts-expect-error Because there is not Web Audio API in Jest environment (Node.js environment), mocks Web Audio API
  const or120 = new OR120(context);

  describe(or120.connect.name, () => {
    /* eslint-disable dot-notation */
    const originalInput  = or120['input'];
    const originalPreEQ  = or120['preEQ']['output'];
    const originalPostEQ = or120['postEQ']['output'];
    /* eslint-enable dot-notation */

    afterAll(() => {
      /* eslint-disable dot-notation */
      or120['input']            = originalInput;
      or120['preEQ']['output']  = originalPreEQ;
      or120['postEQ']['output'] = originalPostEQ;
      /* eslint-enable dot-notation */

      or120.deactivate();
    });

    test('should call `connect` method', () => {
      const inputConnectMock     = jest.fn();
      const inputDisconnectMock  = jest.fn();
      const preEQConnectMock     = jest.fn();
      const preEQDisconnectMock  = jest.fn();
      const postEQConnectMock    = jest.fn();
      const postEQDisconnectMock = jest.fn();

      /* eslint-disable dot-notation */
      or120['input'].connect               = inputConnectMock;
      or120['input'].disconnect            = inputDisconnectMock;
      or120['preEQ']['output'].connect     = preEQConnectMock;
      or120['preEQ']['output'].disconnect  = preEQDisconnectMock;
      or120['postEQ']['output'].connect    = postEQConnectMock;
      or120['postEQ']['output'].disconnect = postEQDisconnectMock;
      /* eslint-enable dot-notation */

      or120.connect();

      expect(inputConnectMock).toHaveBeenCalledTimes(1);
      expect(preEQConnectMock).toHaveBeenCalledTimes(0);
      expect(postEQConnectMock).toHaveBeenCalledTimes(0);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);

      or120.activate();

      expect(inputConnectMock).toHaveBeenCalledTimes(2);
      expect(preEQConnectMock).toHaveBeenCalledTimes(1);
      expect(postEQConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);
    });
  });

  describe(or120.param.name, () => {
    const defaultPreEQParams: OR120Params['pre'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      gain      : 0.5,
      fac       : 2
    };

    const defaultPostEQParams: OR120Params['post'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      bass      : 0,
      middle    : 2.5,
      treble    : 0
    };

    const defaultParams: OR120Params = {
      level  : 1,
      samples: 1024,
      pre    : defaultPreEQParams,
      post   : defaultPostEQParams
    };

    const preEQParams: OR120Params['pre'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      gain      : 0.75,
      fac       : 4
    };

    const postEQParams: OR120Params['post'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      bass      : 10,
      middle    : 2.5,
      treble    : 10,
    };

    const params: OR120Params = {
      level  : 0.5,
      samples: 2048,
      pre    : preEQParams,
      post   : postEQParams
    };

    beforeAll(() => {
      or120.param(params);
    });

    afterAll(() => {
      or120.param(defaultParams);
    });

    // Setter
    test('should return instance of `OR120`', () => {
      expect(or120.param(params)).toBeInstanceOf(OR120);
    });

    // Getter
    test('should return `level`', () => {
      expect(or120.param('level')).toBeCloseTo(0.5, 1);
    });

    test('should return `samples`', () => {
      expect(or120.param('samples')).toBe(2048);
    });

    test('should return Pre-Equalizer parameters', () => {
      expect(or120.param('pre')).toStrictEqual(preEQParams);
    });

    test('should return Post-Equalizer parameters', () => {
      expect(or120.param('post')).toStrictEqual(postEQParams);
    });
  });

  describe(or120.params.name, () => {
    test('should return parameters for Orange OR 120 preamplifier as associative array', () => {
      expect(or120.params()).toStrictEqual({
        state  : false,
        level  : 1,
        samples: 1024,
        pre    : or120.param('pre'),
        post   : or120.param('post')
      });
    });
  });

  describe(or120.activate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = or120.connect;

      const connectMock = jest.fn();

      or120.connect = connectMock;

      or120.activate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      or120.connect = originalConnect;
    });
  });

  describe(or120.deactivate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = or120.connect;

      const connectMock = jest.fn();

      or120.connect = connectMock;

      or120.deactivate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      or120.connect = originalConnect;
    });
  });
});
