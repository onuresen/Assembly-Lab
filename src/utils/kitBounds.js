// Centre and extent of a kit's parts (assembled positions). Used to fit the camera
// when a kit is loaded, so a large kit (for example one exported from Assembly Intelligence)
// is not viewed from inside. Parts are boxes: `pos` is the centre, `size` the extent.
export function kitBounds(parts) {
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (const part of parts || []) {
    const pos = part.pos || part.position
    if (!pos) continue
    const size = part.size || [1, 1, 1]
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], pos[i] - (size[i] || 0) / 2)
      max[i] = Math.max(max[i], pos[i] + (size[i] || 0) / 2)
    }
  }
  if (!Number.isFinite(min[0])) return null
  return { pos: min.map((v, i) => (v + max[i]) / 2), size: min.map((v, i) => max[i] - v) }
}
