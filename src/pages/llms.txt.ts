import { publicProfile } from '../data/profile'

export function GET() {
  // 静的配信時に charset が省略されても日本語を判別できるようにする。
  return new Response('\uFEFF' + publicProfile, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
