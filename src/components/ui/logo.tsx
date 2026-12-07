import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const SPARK_COUNT = 5

function Logo({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([])
  const clicks = useRef(0)
  const tipTimer = useRef<number | undefined>(undefined)
  const [tip, setTip] = useState(false)

  useEffect(() => () => window.clearTimeout(tipTimer.current), [])

  const spark = useCallback(() => {
    const svg = svgRef.current
    if (!svg || typeof svg.animate !== "function") return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduce) {
      svg.animate(
        [{ filter: "brightness(1)" }, { filter: "brightness(1.8)" }, { filter: "brightness(1)" }],
        { duration: 250, easing: "ease-out" }
      )
    } else {
      svg.animate(
        [
          { opacity: 1, filter: "brightness(1)" },
          { opacity: 0.35, filter: "brightness(2)", offset: 0.12 },
          { opacity: 1, filter: "brightness(1.6)", offset: 0.25 },
          { opacity: 0.5, filter: "brightness(2.2)", offset: 0.4 },
          { opacity: 1, filter: "brightness(1.3)", offset: 0.6 },
          { opacity: 0.8, filter: "brightness(1.5)", offset: 0.78 },
          { opacity: 1, filter: "brightness(1)" },
        ],
        { duration: 420, easing: "linear" }
      )
      sparkRefs.current.forEach((el, i) => {
        if (!el) return
        const angle = (-80 + (i * 160) / (SPARK_COUNT - 1) + (Math.random() * 24 - 12)) * (Math.PI / 180)
        const dist = 34 + Math.random() * 30
        const dx = Math.sin(angle) * dist
        const dy = -Math.cos(angle) * dist
        const rot = (Math.atan2(dy, dx) * 180) / Math.PI
        el.animate(
          [
            { opacity: 0, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(0.4)` },
            { opacity: 1, transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5}px)) rotate(${rot}deg) scale(1)`, offset: 0.3 },
            { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot}deg) scale(0.6)` },
          ],
          { duration: 380 + Math.random() * 120, delay: i * 25, easing: "ease-out" }
        )
      })
    }

    window.dispatchEvent(new CustomEvent("cv:spark"))
    clicks.current += 1
    if (clicks.current % 5 === 0) {
      setTip(true)
      window.clearTimeout(tipTimer.current)
      tipTimer.current = window.setTimeout(() => setTip(false), 2000)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative cursor-pointer select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background [-webkit-tap-highlight-color:transparent]",
        className
      )}
      role="button"
      tabIndex={0}
      aria-label="Spark the volt"
      onClick={spark}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          spark()
        }
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1452 1285"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-auto text-neutral-900 dark:text-neutral-100 transition-colors duration-300 motion-reduce:transition-none"
        aria-hidden="true"
        focusable="false"
      >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1010.76 1139.13L1010.96 1139.83L1011.12 1140.37L1010.27 1140.37L1010.76 1139.13Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1057.11 1139.83L1010.96 1139.83L1011.12 1140.37L1010.27 1140.37L1010.76 1139.13L991.302 1073.59L988.056 1062.66L944.655 916.437L929.006 863.715L925.566 852.124L884.468 713.665L841.722 569.653L736.681 215.765L728.367 187.754L671.987 187.748L632.24 187.752L629.999 187.747L629.958 187.747L625.36 187.752L585.611 187.75L698.967 569.649L741.713 713.661L824.003 990.9L836.928 1034.45L844.335 1059.4L868.367 1140.36L868.999 1142.49L885.234 1197.2L911.112 1284.38L953.833 1284.38L957.74 1284.37L1000.46 1284.37L1098.83 1284.38L1100.5 1284.38L1145.46 1284.38L1201.89 1140.37L1369.11 713.676L1425.55 569.666L1378.92 569.669L1280.55 569.662L1233.93 569.665L1227.88 569.661L1377.55 187.769L1394.69 144.033L1451.12 0.0241415L1404.5 0.0270533L1306.13 0.0198286L1259.5 0.022735L719.266 0.00236896L672.639 0.00531131L638.883 -1.88257e-05L638.194 0.000339819L637.604 0.00124786L636.95 0.00312714L636.636 0.00420658C616.72 0.0797668 596.982 1.1677 577.467 3.22208C577.054 3.26569 576.64 3.30973 576.226 3.35409L576.182 3.35905L575.87 3.39265L575.827 3.39719L575.297 3.45472C561.824 4.92372 548.458 6.85327 535.215 9.22819C246.366 61.0281 15.871 324.689 0.780339 642.163C-16.0784 996.83 242.277 1284.35 577.832 1284.36L756.169 1284.37L802.797 1284.37L867.076 1284.37L841.2 1197.2L824.58 1142.5L812.57 1142.5L781.182 1142.5L779.869 1142.49L733.242 1142.49L731.929 1142.49L685.302 1142.49L636.049 1142.49L628.479 1142.49L589.421 1142.49L584.576 1142.48C323.155 1142.48 121.878 918.477 135.012 642.167C147.188 386.008 339.367 174.819 575.628 145.383C589.105 143.704 602.725 142.616 616.463 142.145L616.826 142.133L616.936 142.129L616.991 142.128L617.017 142.127L617.036 142.126L617.303 142.117L617.581 142.109L618.016 142.095L618.247 142.088L618.682 142.075C622.251 141.97 625.829 141.903 629.415 141.881L629.55 141.881L629.804 141.881L629.861 141.881L630.155 141.881L630.549 141.88L630.622 141.88L631.013 141.878L631.027 141.878L631.441 141.878L631.618 141.877L631.876 141.877L632.139 141.877L676.042 141.878L715.202 141.884L761.829 141.881L969.032 141.892L1015.66 141.889L1086.11 141.895L1132.73 141.892L1144.64 141.897L1191.27 141.894L1203.18 141.898L1249.81 141.896L1232.55 187.765L1166.33 356.744L1082.89 569.656L1080.69 575.279L1035.7 690.068L1026.45 713.666L1026.88 713.67L1031.66 713.666L1073.51 713.667L1124.82 713.673L1162.19 713.674L1171.45 713.67L1177.49 713.674L1208.82 713.671L1224.12 713.671L1189.02 803.216L1143.85 918.494L1057.38 1139.13L1057.11 1139.83Z"
        fill="currentColor"
      />
      </svg>
      <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
        {Array.from({ length: SPARK_COUNT }).map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              sparkRefs.current[i] = el
            }}
            className="absolute opacity-0"
            style={{ left: "78%", top: "22%" }}
          >
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="block text-primary">
              <path d="M0 5 L4 1 L7 8 L11 2 L16 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        ))}
      </div>
      <span
        role="status"
        className={cn(
          "pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground shadow-sm transition-opacity duration-200 motion-reduce:transition-none",
          tip ? "opacity-100" : "opacity-0"
        )}
      >
        {tip ? "okay okay, it's charged ⚡" : ""}
      </span>
    </div>
  )
}

export default Logo
