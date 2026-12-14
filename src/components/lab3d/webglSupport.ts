export interface Webgl2ProbeResult {
  supported: boolean;
  isSoftwareGl: boolean;
  preferHighPerformance: boolean;
}

let cachedProbe: Webgl2ProbeResult | null = null;

export function probeWebgl2Support(): Webgl2ProbeResult {
  if (cachedProbe) return cachedProbe;

  if (typeof document === 'undefined' || typeof WebGL2RenderingContext === 'undefined') {
    cachedProbe = { supported: false, isSoftwareGl: true, preferHighPerformance: false };
    return cachedProbe;
  }

  try {
    const canvas = document.createElement('canvas');
    const highPerfGl = canvas.getContext('webgl2', {
      powerPreference: 'high-performance',
    }) as WebGL2RenderingContext | null;
    const gl = highPerfGl || (canvas.getContext('webgl2') as WebGL2RenderingContext | null);

    if (!gl) {
      cachedProbe = { supported: false, isSoftwareGl: true, preferHighPerformance: false };
      return cachedProbe;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

    gl.getExtension('WEBGL_lose_context')?.loseContext();

    cachedProbe = {
      supported: true,
      isSoftwareGl,
      preferHighPerformance: Boolean(highPerfGl),
    };
    return cachedProbe;
  } catch {
    cachedProbe = { supported: false, isSoftwareGl: true, preferHighPerformance: false };
    return cachedProbe;
  }
}
