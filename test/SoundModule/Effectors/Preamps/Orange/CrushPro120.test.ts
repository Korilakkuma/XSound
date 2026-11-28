import type { CrushPro120Params } from '/src/SoundModule/Effectors/Preamps/Orange/CrushPro120';

import { AudioContextMock } from '/mock/AudioContextMock';
import { CrushPro120 } from '/src/SoundModule/Effectors/Preamps/Orange/CrushPro120';

describe(CrushPro120.name, () => {
  const context = new AudioContextMock();

  // @ts-expect-error Because there is not Web Audio API in Jest environment (Node.js environment), mocks Web Audio API
  const pro120 = new CrushPro120(context);

  describe(pro120.connect.name, () => {
    /* eslint-disable dot-notation */
    const originalInput  = pro120['input'];
    const originalPreEQ  = pro120['preEQ']['output'];
    const originalPostEQ = pro120['postEQ']['output'];
    /* eslint-enable dot-notation */

    afterAll(() => {
      /* eslint-disable dot-notation */
      pro120['input']            = originalInput;
      pro120['preEQ']['output']  = originalPreEQ;
      pro120['postEQ']['output'] = originalPostEQ;
      /* eslint-enable dot-notation */

      pro120.deactivate();
    });

    test('should call `connect` method', () => {
      const inputConnectMock     = jest.fn();
      const inputDisconnectMock  = jest.fn();
      const preEQConnectMock     = jest.fn();
      const preEQDisconnectMock  = jest.fn();
      const postEQConnectMock    = jest.fn();
      const postEQDisconnectMock = jest.fn();

      /* eslint-disable dot-notation */
      pro120['input'].connect               = inputConnectMock;
      pro120['input'].disconnect            = inputDisconnectMock;
      pro120['preEQ']['output'].connect     = preEQConnectMock;
      pro120['preEQ']['output'].disconnect  = preEQDisconnectMock;
      pro120['postEQ']['output'].connect    = postEQConnectMock;
      pro120['postEQ']['output'].disconnect = postEQDisconnectMock;
      /* eslint-enable dot-notation */

      pro120.connect();

      expect(inputConnectMock).toHaveBeenCalledTimes(1);
      expect(preEQConnectMock).toHaveBeenCalledTimes(0);
      expect(postEQConnectMock).toHaveBeenCalledTimes(0);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(1);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);

      pro120.activate();

      expect(inputConnectMock).toHaveBeenCalledTimes(2);
      expect(preEQConnectMock).toHaveBeenCalledTimes(1);
      expect(postEQConnectMock).toHaveBeenCalledTimes(1);
      expect(inputDisconnectMock).toHaveBeenCalledTimes(2);
      expect(preEQDisconnectMock).toHaveBeenCalledTimes(0);
      expect(postEQDisconnectMock).toHaveBeenCalledTimes(0);
    });
  });

  describe(pro120.param.name, () => {
    const defaultPreEQParams: CrushPro120Params['pre'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      gain      : 0.5,
      fac       : 2
    };

    const defaultPostEQParams: CrushPro120Params['post'] = {
      state     : false,
      curve     : null,
      oversample: '4x',
      bass      : 0,
      middle    : 2.5,
      treble    : 0
    };

    const defaultParams: CrushPro120Params = {
      level  : 1,
      samples: 1024,
      pre    : defaultPreEQParams,
      post   : defaultPostEQParams
    };

    const preEQParams: CrushPro120Params['pre'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      gain      : 0.75,
      fac       : 2
    };

    const postEQParams: CrushPro120Params['post'] = {
      state     : true,
      curve     : new Float32Array([0, 0, 0, 0]),
      oversample: 'none',
      bass      : 10,
      middle    : -12,
      treble    : 10,
    };

    const params: CrushPro120Params = {
      level  : 0.5,
      samples: 2048,
      pre    : preEQParams,
      post   : postEQParams
    };

    beforeAll(() => {
      pro120.param(params);
    });

    afterAll(() => {
      pro120.param(defaultParams);
    });

    // Setter
    test('should return instance of `CrushPro120`', () => {
      expect(pro120.param(params)).toBeInstanceOf(CrushPro120);
    });

    // Getter
    test('should return `level`', () => {
      expect(pro120.param('level')).toBeCloseTo(0.5, 1);
    });

    test('should return `samples`', () => {
      expect(pro120.param('samples')).toBe(2048);
    });

    test('should return Pre-Equalizer parameters', () => {
      expect(pro120.param('pre')).toStrictEqual(preEQParams);
    });

    test('should return Post-Equalizer parameters', () => {
      expect(pro120.param('post')).toStrictEqual(postEQParams);
    });
  });

  describe(pro120.params.name, () => {
    test('should return parameters for Orange Crush Pro 120 preamplifier as associative array', () => {
      expect(pro120.params()).toStrictEqual({
        state  : false,
        level  : 1,
        samples: 1024,
        pre    : pro120.param('pre'),
        post   : pro120.param('post')
      });
    });
  });

  describe(pro120.activate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = pro120.connect;

      const connectMock = jest.fn();

      pro120.connect = connectMock;

      pro120.activate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      pro120.connect = originalConnect;
    });
  });

  describe(pro120.deactivate.name, () => {
    test('should call `connect` method', () => {
      const originalConnect = pro120.connect;

      const connectMock = jest.fn();

      pro120.connect = connectMock;

      pro120.deactivate();

      expect(connectMock).toHaveBeenCalledTimes(1);

      pro120.connect = originalConnect;
    });
  });
});
