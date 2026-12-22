"use client";

import React, { useEffect, useRef } from 'react'

function capSDF(px: number, py: number, ax: number, ay: number, bx: number, by: number, ra: number, rb: number) {
    const pax = px - ax
    const pay = py - ay
    const bax = bx - ax
    const bay = by - ay
    const l2 = bax * bax + bay * bay || 1e-6
    const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / l2))
    const dx = pax - bax * h
    const dy = pay - bay * h
    const rad = ra + (rb - ra) * h
    const d = Math.hypot(dx, dy) - rad
    return { d, rad, h, dx, dy }
}

function mechBoxSDF(px: number, py: number, ax: number, ay: number, bx: number, by: number, halfH: number) {
    const bax = bx - ax
    const bay = by - ay
    const len = Math.hypot(bax, bay) || 1e-6
    const ux = bax / len
    const uy = bay / len
    const vx = -uy
    const vy = ux
    const rx = px - (ax + bx) * 0.5
    const ry = py - (ay + by) * 0.5
    const lx = rx * ux + ry * uy
    const ly = rx * vx + ry * vy
    const qx = Math.abs(lx) - len * 0.5
    const qy = Math.abs(ly) - halfH
    const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0)
    return { d, lx, ly, len, halfH }
}

const HUMAN_RAMP = ' .,:;-=+*#%@'
const ROBOT_RAMP = ' .:;=+*#%[]'
const SPARK_RAMP = ' .:+*#'

export default function AsciiHandsCanvas() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        let rafId = 0
        let ht = 0
        let handHover = false

        const onEnter = () => { handHover = true }
        const onLeave = () => { handHover = false }
        canvas.addEventListener('pointerenter', onEnter)
        canvas.addEventListener('pointerleave', onLeave)

        const draw = () => {
            const rect = canvas.getBoundingClientRect()
            if (rect.width && rect.height) {
                const dpr = Math.min(window.devicePixelRatio || 1, 2)
                const tw = Math.round(rect.width * dpr)
                const th = Math.round(rect.height * dpr)
                if (canvas.width !== tw || canvas.height !== th) {
                    canvas.width = tw
                    canvas.height = th
                }

                const ctx = canvas.getContext('2d')
                if (ctx) {
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
                    const w = rect.width
                    const h = rect.height
                    ctx.clearRect(0, 0, w, h)

                    const fg = '#f4f4f5'
                    const accent = '#38bdf8'

                    ht += handHover ? 0.028 : 0.016
                    const rawPhase = (Math.sin(ht * 1.15 - 0.6) + 1) * 0.5
                    const approach = handHover ? Math.min(1, rawPhase * 0.35 + 0.65) : rawPhase
                    const gap = (1 - Math.pow(approach, 0.7)) * 0.055
                    const bob = Math.sin(ht * 1.15) * 0.01
                    const contactStrength = Math.max(0, 1 - gap / 0.016)

                    const cols = w < 400 ? 52 : 68
                    const cellW = w / cols
                    const cellH = cellW * 1.48
                    const rows = Math.max(18, Math.floor(h / cellH))
                    const offsetY = (h - rows * cellH) * 0.5
                    const fontSize = Math.max(8, Math.floor(cellH * 0.92))

                    ctx.font = `600 ${fontSize}px var(--font-mono), "JetBrains Mono", ui-monospace, monospace`
                    ctx.textAlign = 'center'
                    ctx.textBaseline = 'middle'

                    const cx = 0.5
                    const cy = 0.49
                    const lx = -gap * 0.5
                    const rx = gap * 0.5
                    const hy = -bob * 0.5
                    const ry = bob * 0.5

                    const aspect = h / w
                    const my = cy * aspect

                    const humanSegs: [number, number, number, number, number, number][] = [
                        [-0.08 + lx, my + 0.24 + hy, 0.14 + lx, my + 0.12 + hy, 0.082, 0.06],
                        [0.14 + lx, my + 0.12 + hy, 0.27 + lx, my + 0.04 + hy, 0.062, 0.072],
                        [0.18 + lx, my + 0.08 + hy, 0.3 + lx, my + 0.08 + hy, 0.052, 0.046],
                        [0.27 + lx, my + 0.015 + hy, 0.39 + lx, my - 0.01 + hy, 0.025, 0.02],
                        [0.39 + lx, my - 0.01 + hy, 0.486 + lx, my + 0.002 + hy, 0.02, 0.013],
                        [0.29 + lx, my + 0.048 + hy, 0.39 + lx, my + 0.062 + hy, 0.022, 0.017],
                        [0.39 + lx, my + 0.062 + hy, 0.43 + lx, my + 0.095 + hy, 0.017, 0.012],
                        [0.28 + lx, my + 0.078 + hy, 0.36 + lx, my + 0.11 + hy, 0.021, 0.016],
                        [0.36 + lx, my + 0.11 + hy, 0.34 + lx, my + 0.15 + hy, 0.016, 0.012],
                        [0.26 + lx, my + 0.105 + hy, 0.31 + lx, my + 0.145 + hy, 0.018, 0.013],
                        [0.2 + lx, my + 0.125 + hy, 0.27 + lx, my + 0.175 + hy, 0.028, 0.019],
                    ]

                    const robotArmSegs: [number, number, number, number, number][] = [
                        [1.06 + rx, my - 0.26 + ry, 0.85 + rx, my - 0.15 + ry, 0.064],
                        [0.82 + rx, my - 0.13 + ry, 0.72 + rx, my - 0.07 + ry, 0.052],
                        [0.72 + rx, my - 0.07 + ry, 0.63 + rx, my - 0.03 + ry, 0.056],
                    ]

                    const robotJoints = [
                        { x: 0.835 + rx, y: my - 0.14 + ry, r: 0.058 },
                        { x: 0.72 + rx, y: my - 0.07 + ry, r: 0.036 },
                        { x: 0.625 + rx, y: my - 0.015 + ry, r: 0.024 },
                        { x: 0.56 + rx, y: my - 0.008 + ry, r: 0.016 },
                        { x: 0.63 + rx, y: my + 0.04 + ry, r: 0.02 },
                        { x: 0.64 + rx, y: my + 0.078 + ry, r: 0.018 },
                    ]

                    const robotFingers: [number, number, number, number, number][] = [
                        [0.625 + rx, my - 0.015 + ry, 0.56 + rx, my - 0.008 + ry, 0.017],
                        [0.56 + rx, my - 0.008 + ry, 0.514 + rx, my + 0.002 + ry, 0.012],
                        [0.63 + rx, my + 0.035 + ry, 0.565 + rx, my + 0.058 + ry, 0.015],
                        [0.565 + rx, my + 0.058 + ry, 0.548 + rx, my + 0.095 + ry, 0.011],
                        [0.64 + rx, my + 0.072 + ry, 0.595 + rx, my + 0.112 + ry, 0.014],
                        [0.69 + rx, my + 0.02 + ry, 0.66 + rx, my + 0.095 + ry, 0.019],
                    ]

                    for (let row = 0; row < rows; row++) {
                        const sy = (row + 0.5) * cellH + offsetY
                        const py = (sy / h) * aspect
                        for (let col = 0; col < cols; col++) {
                            const sx = (col + 0.5) * cellW
                            const px = sx / w

                            let hd = 99
                            let bestH: ReturnType<typeof capSDF> | null = null
                            for (const s of humanSegs) {
                                const res = capSDF(px, py, s[0], s[1], s[2], s[3], s[4], s[5])
                                if (res.d < hd) {
                                    hd = res.d
                                    bestH = res
                                }
                            }

                            let rd = 99
                            let isJoint = false
                            let isRim = false
                            let rShade = 0.5
                            for (const b of robotArmSegs) {
                                const res = mechBoxSDF(px, py, b[0], b[1], b[2], b[3], b[4])
                                if (res.d < rd) {
                                    rd = res.d
                                    isRim = Math.abs(res.ly) > b[4] * 0.72 || Math.abs(res.lx) > res.len * 0.44
                                    rShade = 0.45 + 0.45 * (1 - Math.abs(res.ly) / (b[4] + 1e-4))
                                }
                            }
                            for (const f of robotFingers) {
                                const res = mechBoxSDF(px, py, f[0], f[1], f[2], f[3], f[4])
                                if (res.d < rd) {
                                    rd = res.d
                                    isRim = Math.abs(res.ly) > f[4] * 0.65
                                    rShade = 0.55 + 0.35 * (1 - Math.abs(res.ly) / (f[4] + 1e-4))
                                }
                            }
                            for (const j of robotJoints) {
                                const d = Math.hypot(px - j.x, py - j.y) - j.r
                                if (d < rd) {
                                    rd = d
                                    isJoint = true
                                    const ringDist = Math.abs(Math.hypot(px - j.x, py - j.y) - j.r * 0.55)
                                    isRim = ringDist < j.r * 0.25
                                    rShade = 0.75
                                }
                            }

                            if (hd < 0 && hd <= rd && bestH) {
                                const depth = Math.max(0, Math.min(1, -hd / (bestH.rad || 0.03)))
                                const light = Math.max(0.18, Math.min(1, 0.38 + depth * 0.55 - (bestH.dy / (bestH.rad || 1)) * 0.28))
                                const idx = Math.min(HUMAN_RAMP.length - 1, Math.max(1, Math.floor(light * (HUMAN_RAMP.length - 1))))
                                const ch = HUMAN_RAMP[idx]
                                const distTip = Math.hypot(px - cx, py - my)
                                const nearSpark = contactStrength > 0.1 && distTip < 0.06
                                ctx.fillStyle = nearSpark ? accent : fg
                                ctx.globalAlpha = nearSpark ? 0.95 : 0.35 + light * 0.58
                                ctx.fillText(ch, sx, sy)
                                continue
                            }

                            if (rd < 0) {
                                let ch = '='
                                if (isJoint) {
                                    ch = isRim ? '@' : Math.abs(px - rx - 0.835) < 0.014 ? '+' : 'O'
                                    if (rd > -0.011 && !isRim) ch = 'o'
                                } else if (isRim) {
                                    ch = (row + col) % 2 === 0 ? '[' : '='
                                } else {
                                    const idx = Math.min(ROBOT_RAMP.length - 1, Math.max(2, Math.floor(rShade * (ROBOT_RAMP.length - 1))))
                                    ch = ROBOT_RAMP[idx]
                                    if ((col - Math.round(ht * 2)) % 7 === 0 && rd < -0.01) ch = '|'
                                }
                                const distTip = Math.hypot(px - cx, py - my)
                                const nearSpark = contactStrength > 0.1 && distTip < 0.065
                                ctx.fillStyle = nearSpark || (isJoint && isRim) ? accent : fg
                                ctx.globalAlpha = nearSpark ? 0.95 : isJoint ? 0.92 : 0.42 + rShade * 0.5
                                ctx.fillText(ch, sx, sy)
                                continue
                            }

                            const distCenter = Math.hypot(px - cx, py - my)
                            if (contactStrength > 0.02 && distCenter < 0.22) {
                                const ripple = Math.sin(distCenter * 62 - ht * 9.5)
                                const env = Math.max(0, 1 - distCenter / 0.22) * contactStrength
                                if (distCenter < 0.022 && contactStrength > 0.55) {
                                    ctx.fillStyle = accent
                                    ctx.globalAlpha = contactStrength
                                    ctx.fillText('*', sx, sy)
                                } else if (ripple > 0.45 && env > 0.12) {
                                    const si = Math.min(SPARK_RAMP.length - 1, Math.max(1, Math.floor(env * SPARK_RAMP.length)))
                                    ctx.fillStyle = accent
                                    ctx.globalAlpha = Math.min(0.95, env * 1.15)
                                    ctx.fillText(SPARK_RAMP[si], sx, sy)
                                }
                            } else if (distCenter < 0.11) {
                                const pulse = 0.5 + 0.5 * Math.sin(ht * 4 + distCenter * 30)
                                if (Math.abs(py - my) < 0.016 && pulse > 0.72) {
                                    ctx.fillStyle = accent
                                    ctx.globalAlpha = 0.35 * pulse
                                    ctx.fillText('.', sx, sy)
                                }
                            }
                        }
                    }

                    ctx.globalAlpha = 1
                }
            }

            rafId = requestAnimationFrame(draw)
        }

        rafId = requestAnimationFrame(draw)
        return () => {
            cancelAnimationFrame(rafId)
            canvas.removeEventListener('pointerenter', onEnter)
            canvas.removeEventListener('pointerleave', onLeave)
        }
    }, [])

    return (
        <div className="relative w-full h-[300px] sm:h-[380px]">
            <canvas
                ref={canvasRef}
                className="block w-full h-full"
                aria-label="Animated ASCII art of a human hand and robotic arm touching fingertips"
            />
        </div>
    )
}
