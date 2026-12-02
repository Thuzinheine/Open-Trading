/**
 * WebGL2 Hardware-Accelerated Chart Layer Renderer (TitanCharts / percept.one style)
 * Renders high-frequency EMA Cloud ribbons and Session Break lines using a single
 * dynamic Float32Array vertex buffer on the GPU at locked 60/120fps, with seamless
 * Canvas2D fallback if WebGL2 is unavailable.
 */

export interface CloudPoint {
  x: number;
  yf: number;
  ys: number;
}

export interface CloudRibbonRun {
  isBull: boolean;
  pts: CloudPoint[];
}

function parseCssColorToRgba(css: string, alphaOverride?: number): [number, number, number, number] {
  const clean = css.trim();
  if (clean.startsWith('rgba') || clean.startsWith('rgb')) {
    const match = clean.match(/[\d.]+/g);
    if (match && match.length >= 3) {
      const r = Math.min(255, Math.max(0, Number(match[0]))) / 255;
      const g = Math.min(255, Math.max(0, Number(match[1]))) / 255;
      const b = Math.min(255, Math.max(0, Number(match[2]))) / 255;
      const a =
        alphaOverride !== undefined
          ? alphaOverride
          : match.length >= 4
            ? Math.min(1, Math.max(0, Number(match[3])))
            : 1;
      return [r, g, b, a];
    }
  }
  if (clean.startsWith('#')) {
    const hex = clean.slice(1);
    if (hex.length === 3) {
      const r = parseInt(hex[0] + hex[0], 16) / 255;
      const g = parseInt(hex[1] + hex[1], 16) / 255;
      const b = parseInt(hex[2] + hex[2], 16) / 255;
      return [r, g, b, alphaOverride ?? 1];
    }
    if (hex.length >= 6) {
      const r = parseInt(hex.slice(0, 2), 16) / 255;
      const g = parseInt(hex.slice(2, 4), 16) / 255;
      const b = parseInt(hex.slice(4, 6), 16) / 255;
      const a =
        alphaOverride !== undefined
          ? alphaOverride
          : hex.length === 8
            ? parseInt(hex.slice(6, 8), 16) / 255
            : 1;
      return [r, g, b, a];
    }
  }
  return [0.16, 0.38, 1.0, alphaOverride ?? 0.14];
}

const VERT_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
layout(location = 1) in vec4 a_color;
uniform vec2 u_res;
out vec4 v_color;
void main() {
  vec2 clip = (a_pos / u_res) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_color = a_color;
}
`;

const FRAG_SRC = `#version 300 es
precision mediump float;
in vec4 v_color;
out vec4 outColor;
void main() {
  outColor = vec4(v_color.rgb * v_color.a, v_color.a);
}
`;

export class WebGL2CloudRenderer {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null = null;
  private ctx2d: CanvasRenderingContext2D | null = null;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private vbo: WebGLBuffer | null = null;
  private uResLoc: WebGLUniformLocation | null = null;
  private scratchBuf: Float32Array = new Float32Array(16384);
  private isClear = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.initWebGL2();
  }

  private initWebGL2(): void {
    try {
      const gl = this.canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
      if (!gl) {
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }

      const vs = this.compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = this.compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) {
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }

      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return;
      }

      const vao = gl.createVertexArray();
      const vbo = gl.createBuffer();
      if (!vao || !vbo) return;

      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, this.scratchBuf.byteLength, gl.DYNAMIC_DRAW);

      // Stride = 6 floats (x, y, r, g, b, a) = 24 bytes
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
      gl.bindVertexArray(null);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      this.gl = gl;
      this.program = prog;
      this.vao = vao;
      this.vbo = vbo;
      this.uResLoc = gl.getUniformLocation(prog, 'u_res');
    } catch {
      this.ctx2d = this.canvas.getContext('2d');
    }
  }

  private compileShader(
    gl: WebGL2RenderingContext,
    type: number,
    src: string
  ): WebGLShader | null {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  private ensureCapacity(floatCount: number): void {
    if (floatCount <= this.scratchBuf.length) return;
    let nextLen = this.scratchBuf.length;
    while (nextLen < floatCount) nextLen *= 2;
    this.scratchBuf = new Float32Array(nextLen);
    if (this.gl && this.vbo) {
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.vbo);
      this.gl.bufferData(this.gl.ARRAY_BUFFER, this.scratchBuf.byteLength, this.gl.DYNAMIC_DRAW);
    }
  }

  public clear(cssW: number, cssH: number, dpr: number): void {
    if (this.isClear) return;
    this.isClear = true;
    if (this.gl) {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    if (this.ctx2d) {
      this.ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx2d.clearRect(0, 0, cssW, cssH);
    }
  }

  public render(params: {
    cssW: number;
    cssH: number;
    dpr: number;
    runs: CloudRibbonRun[];
    bullColorCss: string;
    bearColorCss: string;
    sessionBreakXs: number[];
    sessionBreakColorCss: string;
  }): void {
    const {
      cssW,
      cssH,
      dpr,
      runs,
      bullColorCss,
      bearColorCss,
      sessionBreakXs,
      sessionBreakColorCss,
    } = params;

    if (runs.length === 0 && sessionBreakXs.length === 0) {
      this.clear(cssW, cssH, dpr);
      return;
    }

    this.isClear = false;

    if (this.gl && this.program && this.vao && this.vbo) {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const bullRgba = parseCssColorToRgba(bullColorCss);
      const bearRgba = parseCssColorToRgba(bearColorCss);
      const breakRgba = parseCssColorToRgba(sessionBreakColorCss, 0.45);

      // Calculate required vertex buffer size (6 floats per vertex, 6 vertices per quad segment)
      let totalSegments = 0;
      for (let r = 0; r < runs.length; r++) {
        const len = runs[r].pts.length;
        if (len >= 2) totalSegments += len - 1;
      }
      // Dashed session breaks: 1px wide vertical dash quads every 8px
      const dashStep = 8;
      const dashesPerLine = sessionBreakXs.length > 0 ? Math.ceil(cssH / dashStep) : 0;
      const totalBreakQuads = sessionBreakXs.length * dashesPerLine;

      const requiredFloats = (totalSegments + totalBreakQuads) * 6 * 6;
      if (requiredFloats === 0) return;
      this.ensureCapacity(requiredFloats);

      const buf = this.scratchBuf;
      let offset = 0;

      const pushVert = (
        x: number,
        y: number,
        c: [number, number, number, number]
      ) => {
        buf[offset++] = x;
        buf[offset++] = y;
        buf[offset++] = c[0];
        buf[offset++] = c[1];
        buf[offset++] = c[2];
        buf[offset++] = c[3];
      };

      // 1. Pack EMA Cloud ribbon triangles
      for (let r = 0; r < runs.length; r++) {
        const run = runs[r];
        const pts = run.pts;
        if (pts.length < 2) continue;
        const col = run.isBull ? bullRgba : bearRgba;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          // Triangle 1: (p0.x, p0.yf) -> (p0.x, p0.ys) -> (p1.x, p1.yf)
          pushVert(p0.x, p0.yf, col);
          pushVert(p0.x, p0.ys, col);
          pushVert(p1.x, p1.yf, col);
          // Triangle 2: (p0.x, p0.ys) -> (p1.x, p1.ys) -> (p1.x, p1.yf)
          pushVert(p0.x, p0.ys, col);
          pushVert(p1.x, p1.ys, col);
          pushVert(p1.x, p1.yf, col);
        }
      }

      // 2. Pack Session Break vertical dashed lines
      if (sessionBreakXs.length > 0) {
        for (let b = 0; b < sessionBreakXs.length; b++) {
          const x0 = sessionBreakXs[b] - 0.5;
          const x1 = x0 + 1.0;
          for (let y = 0; y < cssH; y += dashStep) {
            const y1 = Math.min(cssH, y + 4);
            pushVert(x0, y, breakRgba);
            pushVert(x0, y1, breakRgba);
            pushVert(x1, y, breakRgba);
            pushVert(x0, y1, breakRgba);
            pushVert(x1, y1, breakRgba);
            pushVert(x1, y, breakRgba);
          }
        }
      }

      const vertexCount = offset / 6;
      if (vertexCount > 0) {
        gl.useProgram(this.program);
        if (this.uResLoc) {
          gl.uniform2f(this.uResLoc, cssW, cssH);
        }
        gl.bindVertexArray(this.vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf.subarray(0, offset));
        gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
        gl.bindVertexArray(null);
      }
      return;
    }

    // Fallback 2D Canvas path
    if (!this.ctx2d) return;
    const ctx = this.ctx2d;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    if (sessionBreakXs.length > 0) {
      ctx.save();
      ctx.strokeStyle = sessionBreakColorCss;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      for (let i = 0; i < sessionBreakXs.length; i++) {
        const x = sessionBreakXs[i];
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, cssH);
        ctx.stroke();
      }
      ctx.restore();
    }

    for (let r = 0; r < runs.length; r++) {
      const run = runs[r];
      const runPts = run.pts;
      if (runPts.length < 2) continue;
      ctx.fillStyle = run.isBull ? bullColorCss : bearColorCss;
      ctx.beginPath();
      ctx.moveTo(runPts[0].x, runPts[0].yf);
      for (let k = 1; k < runPts.length; k++) {
        ctx.lineTo(runPts[k].x, runPts[k].yf);
      }
      for (let k = runPts.length - 1; k >= 0; k--) {
        ctx.lineTo(runPts[k].x, runPts[k].ys);
      }
      ctx.closePath();
      ctx.fill();
    }
  }
}
