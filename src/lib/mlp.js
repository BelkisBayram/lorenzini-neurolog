import model from '../model/mlp.json'

// Forward pass of the small MLP trained in Week 2 (16 -> 64 -> 32 -> 4, ReLU + softmax).
// Runs entirely in the browser: no server, no data leaves the page.
function dense(x, W, b, relu) {
  const out = new Array(b.length).fill(0)
  for (let j = 0; j < b.length; j++) {
    let s = b[j]
    for (let i = 0; i < x.length; i++) s += x[i] * W[i][j]
    out[j] = relu ? Math.max(0, s) : s
  }
  return out
}

export function predict(channels) {
  const x = channels.map((v, i) => (v - model.mean[i]) / model.scale[i])
  const h1 = dense(x, model.W1, model.b1, true)
  const h2 = dense(h1, model.W2, model.b2, true)
  const z = dense(h2, model.W3, model.b3, false)
  const m = Math.max(...z)
  const e = z.map((v) => Math.exp(v - m))
  const sum = e.reduce((a, b) => a + b, 0)
  return e.map((v) => v / sum)
}

export const CLASSES = model.classes
export const HELD_OUT_ACCURACY = model.heldOutAccuracy
export const RANDOM_SPLIT_ACCURACY = model.randomSplitAccuracy
