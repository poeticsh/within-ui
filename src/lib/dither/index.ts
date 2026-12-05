export { BAYER_4, getThresholdMap, isInked, thresholdAt, type DitherMatrix, type ThresholdMap } from './matrices'
export { cssColor, DEFAULT_PALETTE, MOTION, type DitherColor, type DitherColorName, type DitherPalette, type Rgba } from './tokens'
export {
  ditherMaskStyle,
  fillStyle,
  SERIES_COLORS,
  seriesColor,
  type Bloom,
  type DitherMaskStyleOptions,
  type FillEdge,
  type FillStyleOptions,
  type FillVariant,
} from './style'
export { readDitherCell } from './color'
export { useFrameLoop, usePrefersReducedMotion, type FrameLoopCallback, type FrameLoopOptions, type FrameLoopState } from './motion'
export { DitherShader, type DitherShaderProps, type DitherShaderState, type DitherUniforms, type ShaderUniformValue } from './shader'
export { BloomGroup, FillPattern, type BloomGroupProps, type FillPatternProps, type FillRamp } from './fill'
export {
  ditherImage,
  type DiffuseOptions,
  type DiffusionMethod,
  type DiffusionOptions,
  type DitherMethod,
  type ImagePalette,
  type OrderedMethod,
  type OrderedOptions,
  type PaletteColor,
  type PixelBuffer,
} from './diffuse'
export { TideField, type TideFieldProps } from '../../components/tide-field'
