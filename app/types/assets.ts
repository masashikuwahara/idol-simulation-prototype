export type BackgroundAsset = {
  src: string
  focalPoint: string
  fallbackLabel: string
}

export type BgmAsset = {
  src: string
  volume: number
  loop: boolean
  fadeInMs: number
  fadeOutMs: number
}

export type SfxAsset = {
  src: string
  volume: number

  /**
   * 同じSEを同時に鳴らせる最大数。
   * 1の場合、再度呼ばれたときは前の再生を止めて鳴らし直す。
   */
  maxInstances: number
}