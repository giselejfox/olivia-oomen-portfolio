"use client"

import { useEffect, useRef } from "react";
import Link from "next/link";

const CARD_W = 9;          // vh
const CARD_H = 11;          // vh
const MIN_SLOTS = 9;       // repeat projects until the ring looks full
const AUTO_SPEED = -0.08;   // degrees per frame
const DRAG = 0.05;          // degrees per pixel dragged

export default function MobileScrollingCarousel({ projectData }) {
    const stageRef = useRef(null);
    const ringRef = useRef(null);

    const copies = projectData.length ? Math.ceil(MIN_SLOTS / projectData.length) : 0;
    const slots = Array.from({ length: copies }, (_, copy) =>
    projectData.map((project) => ({ project, key: `${project.slug}-${copy}` }))
        ).flat().flatMap((slot) => [slot, { key: `${slot.key}-name`, isName: true }]);

    const radius = Math.max(34, (slots.length * CARD_H * 1.1) / (2 * Math.PI));
    const perspective = radius * 2;

    useEffect(() => {
        const stage = stageRef.current;
        const ring = ringRef.current;
        const auto = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : AUTO_SPEED;
        let angle = 0, speed = auto, lastY = null, moved = 0, frame;

        const down = (e) => { lastY = e.clientY; moved = 0; speed = 0; };
        const move = (e) => {
            if (lastY === null) return;
            const d = e.clientY - lastY;
            lastY = e.clientY;
            moved += Math.abs(d);
            angle -= d * DRAG;
            speed = -d * DRAG;
        };
        const up = () => { lastY = null; };
        const wheel = (e) => { speed += e.deltaY * 0.004; };
        // A swipe shouldn't open the project under your finger
        const click = (e) => {
            if (moved > 8 && e.detail !== 0) { e.preventDefault(); e.stopPropagation(); }
        };
        const noDrag = (e) => e.preventDefault();

        stage.addEventListener("pointerdown", down);
        stage.addEventListener("wheel", wheel, { passive: true });
        stage.addEventListener("click", click, true);
        stage.addEventListener("dragstart", noDrag);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", up);

        let paused = false;
        const focusIn = (e) => {
            if (!e.target.matches(":focus-visible")) return; // ignore taps and clicks
            const i = Array.from(ring.children).findIndex((c) => c.contains(e.target));
            if (i < 0) return; // WORK or ABOUT
            paused = true;
            speed = 0;
            angle = -i * (360 / ring.children.length);
            stage.scrollTop = 0;
        };
        const focusOut = () => { paused = false; };
        stage.addEventListener("focusin", focusIn);
        stage.addEventListener("focusout", focusOut);

        const tick = () => {
            speed = Math.max(-6, Math.min(6, speed));
            if (lastY === null && !paused) {
                angle += speed;
                speed += (auto - speed) * 0.05;
            }
            // ring.style.transform = `perspective(${perspective}vh) rotateX(${angle}deg)`;

            const step = 360 / ring.children.length;
            Array.from(ring.children).forEach((card, i) => {
                const deg = i * step + angle;
                const a = ((deg % 360) + 360) % 360;
                const distance = Math.min(a, 360 - a);
                const closeness = Math.max(0, 1 - distance / (step * 1.5));

                card.style.transform = `translate(-50%, -50%) perspective(${perspective}vh) rotateX(${deg}deg) translateZ(${radius}vh)`;
                card.style.zIndex = Math.round(Math.cos(deg * Math.PI / 180) * 1000) + 1000;

                const img = card.querySelector("img");
                if (img) img.style.transform = `scale(${1 + 0.5 * closeness})`;
            });

            frame = requestAnimationFrame(tick); // keeps it moving
        };
        tick();

        return () => {
            cancelAnimationFrame(frame);
            stage.removeEventListener("pointerdown", down);
            stage.removeEventListener("wheel", wheel);
            stage.removeEventListener("click", click, true);
            stage.removeEventListener("dragstart", noDrag);
            stage.removeEventListener("focusin", focusIn);
            stage.removeEventListener("focusout", focusOut);    
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
        };
    }, [perspective]);

    return (
        <div
            ref={stageRef}
            style={{ position: "relative", height: "100dvh", overflow: "hidden", touchAction: "none", userSelect: "none" }}
        >
            <style>{`.navbar { display: none !important; }`}</style>
            <div
                ref={ringRef}
                style={{ position: "absolute", top: "50%", left: "50%", transformStyle: "preserve-3d" }}
            >
                {slots.map(({ project, key, isName }, i) => (
                    <div
                        key={key}
                        style={{
                            position: "absolute",
                            width: `${CARD_W}vh`,
                            height: `${CARD_H}vh`,
                            // overflow: "hidden",
                            backfaceVisibility: "hidden",
                            transform: `translate(-50%, -50%) rotateX(${(i * 360) / slots.length}deg) translateZ(${radius}vh)`,
                        }}
                    >
                    {isName ? (
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", whiteSpace: "nowrap", font: "bold 1.1vh Helvetica, Arial, sans-serif" }}>
                        OLIVIA OOMEN
                    </span>
                        ) : (
                    <Link 
                        href={`/work/${project.slug}`} 
                        style={{ display: "block", width: "100%", height: "100%" }} 
                        tabIndex={i >= projectData.length * 2 ? -1 : undefined}
                        aria-hidden={i >= projectData.length * 2 ? true : undefined}
                    >
                        <img
                            src={project.iconUrl}
                            alt={project.title}
                            draggable={false}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                    </Link>
                )}
                    </div>
                ))}
            </div>
            {[["WORK", "/work", "left"], ["ABOUT", "/about", "right"]].map(([label, href, side]) => (
                <Link
                    key={label}
                    href={href}
                    style={{
                        position: "absolute",
                        top: "50%",
                        [side]: 12,
                        transform: "translateY(-50%)",
                        zIndex: 3000,
                        color: "#000",
                        textDecoration: "none",
                        font: "bold 18px Helvetica, Arial, sans-serif",
                    }}
                >
                    {label}
                </Link>
            ))}
        </div>
    )
}