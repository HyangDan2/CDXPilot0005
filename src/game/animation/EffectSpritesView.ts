import Phaser from 'phaser';

/**
 * WO-EIRA-ART-01 R1.0 B04 effect sprites.
 * Sheets are 2240x1120, 4x2 grid of 560px cells, 8 frames.
 * Frame selection is progress-to-frame: min(7, floor(progress * 8)).
 * Presentation only: timing, hitboxes and telegraph judgement stay in the
 * simulation and in the procedural AttackEffectsView, which remains as the
 * fallback when a texture is missing (missing-PNG e2e).
 */
export const EFFECT_CELL = 560;
export const EFFECT_FRAMES = 8;
export const EFFECT_KEYS = [
  'fx-slash-trail',
  'fx-spark',
  'fx-arrow',
  'fx-magic-bullet',
  'fx-potion',
  'fx-telegraph',
  'fx-aura',
] as const;
export type EffectKey = (typeof EFFECT_KEYS)[number];

export function effectFrame(progress: number): number {
  return Math.min(EFFECT_FRAMES - 1, Math.max(0, Math.floor(progress * EFFECT_FRAMES)));
}

interface SpriteOptions {
  scale?: number;
  alpha?: number;
  flipX?: boolean;
  depth?: number;
  tint?: number;
  rotation?: number;
}

export class EffectSprites {
  private pools = new Map<EffectKey, Phaser.GameObjects.Image[]>();
  private used = new Map<EffectKey, number>();

  constructor(private scene: Phaser.Scene) {}

  begin() {
    for (const [key, pool] of this.pools) {
      const used = this.used.get(key) ?? 0;
      for (let i = used; i < pool.length; i++) pool[i].setVisible(false);
    }
    this.used.clear();
  }

  sprite(key: EffectKey, x: number, y: number, progress: number, options: SpriteOptions = {}) {
    if (!this.scene.textures.exists(key)) return;
    const index = this.used.get(key) ?? 0;
    this.used.set(key, index + 1);
    let pool = this.pools.get(key);
    if (!pool) {
      pool = [];
      this.pools.set(key, pool);
    }
    let image = pool[index];
    if (!image) {
      image = this.scene.add.image(0, 0, key).setOrigin(0.5);
      pool.push(image);
    }
    const frame = effectFrame(progress);
    image
      .setTexture(key)
      .setFrame(image.texture.has(String(frame)) ? frame : '__BASE')
      .setPosition(x, y)
      .setScale(options.scale ?? 0.35)
      .setAlpha(options.alpha ?? 0.9)
      .setFlipX(options.flipX ?? false)
      .setDepth(options.depth ?? 801)
      .setRotation(options.rotation ?? 0)
      .setVisible(true);
    if (options.tint === undefined) image.clearTint();
    else image.setTint(options.tint);
  }

  reset() {
    for (const pool of this.pools.values()) for (const image of pool) image.setVisible(false);
    this.used.clear();
  }
}
