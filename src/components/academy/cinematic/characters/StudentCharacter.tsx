"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Group, MathUtils, SRGBColorSpace } from "three";
import type { Slug } from "@/lib/academy/story";
import { academyManifest } from "../config/asset-manifest";
import { useAcademyActor } from "./useAcademyActor";

const smooth = MathUtils.smoothstep;

export function StudentCharacter({ time, slug }: { slug: Slug; time: RefObject<number> }) {
  const actor = useAcademyActor(false, slug === "graduation");
  const sketchbookTex = useTexture(academyManifest.textures.sketchbookPage);
  const book = useRef<Group>(null);
  const pen = useRef<Group>(null);
  const bag = useRef<Group>(null);
  const certificate = useRef<Group>(null);

  useFrame(({ clock }) => {
    const t = time.current;
    const { root, pose, head, smile, spine, leftHand, rightHand } = actor;
    const walking = slug === "chennai" || slug === "reception";

    if (walking) {
      const street = slug === "chennai";
      const distance = (street ? 4.2 : 3.0) * t;
      root.position.set(street ? -2.0 + distance : 0.18, 0, street ? 0 : 2.47 - distance);
      root.rotation.set(0, street ? Math.PI / 2 : Math.PI, 0);

      if (slug === "reception") {
        // Walk through opening doors, then pause & admire the academy reception
        const pauseWeight = smooth(t, 0.72, 0.92);
        pose("walk", (distance / 1.49) % 1, 1 - pauseWeight);
        pose("look-around", smooth(t, 0.7, 1), pauseWeight);
      } else {
        pose("walk", (distance / 1.49) % 1, 1);
      }
    } else if (slug === "graduation") {
      root.position.set(0.035, 0, 0);
      root.rotation.set(0, -0.54 * (1 - smooth(t, 0.16, 0.63)), 0);
      const celebrate = smooth(t, 0.56, 0.88);
      pose("receive-certificate", smooth(t, 0, 0.72), 1 - celebrate);
      pose("celebrate-subtle", smooth(t, 0.56, 1), celebrate);
      smile.scale.setX(1 + 0.28 * smooth(t, 0.24, 0.64));
    } else {
      const atHome = slug === "home";
      const stand = atHome ? smooth(t, 0.44, 0.82) : 0;
      const stride = atHome ? smooth(t, 0.8, 1) : 0;
      root.position.set(0.055 * stride, 0, 0.61 * stride);
      root.rotation.set(0, -Math.PI / 2 + 1.6 * smooth(stand, 0.68, 1), 0);

      const writing = atHome ? 1 : smooth(t, 0.2, 0.52);
      const step = smooth(stride, 0, 0.23);
      pose("write-notes", (t * 6) % 1, (1 - stand) * writing);
      pose("study", t, (1 - stand) * (1 - writing));
      pose("stand-up", stand, stand * (1 - step));
      pose("walk", stride * 0.41, step);
    }

    actor.update();

    // Subtle organic breathing and head motion layered cleanly over keyframed poses
    const breath = clock.elapsedTime * 1.74;
    spine.rotateX(Math.sin(breath) * 0.008);
    head.rotateZ(0.025 * Math.sin(breath * 0.57));
    if (slug === "classroom") {
      head.rotateX(-0.28 * (1 - smooth(t, 0.2, 0.48)));
    }

    if (book.current) {
      const lift = walking ? 1 : slug === "home" ? smooth(t, 0.44, 0.66) : 0;
      const prop = book.current;
      prop.position.set(0.036, -0.02, -0.27);
      leftHand.localToWorld(prop.position);
      const deskTarget = slug === "classroom" ? { x: -0.45, y: 0.742, z: 0.28 } : { x: -0.47, y: 0.745, z: 0.04 };
      prop.position.lerp(deskTarget, 1 - lift);
      prop.rotation.set(1.36 * lift, root.rotation.y * lift, 0, "YXZ");

      if (pen.current) {
        pen.current.position.set(0.006, 0.002, -0.292);
        rightHand.localToWorld(pen.current.position);
        pen.current.visible = lift < 0.12;
      }
    }

    if (bag.current && walking) {
      bag.current.visible = true;
      bag.current.position.copy(root.position);
      bag.current.rotation.copy(root.rotation);
    }

    if (certificate.current) {
      const give = smooth(t, 0, 0.44);
      // Positioned forward enough that palms/fingers support the bottom edge cleanly without piercing the cover
      certificate.current.position.set(-0.464 + 0.5 * give, 1.03 + 0.115 * give, 0.36);
      certificate.current.rotation.y = -0.62 * (1 - give);
    }
  });

  return (
    <>
      <primitive object={actor.root} />
      {slug !== "graduation" ? (
        <>
          <group ref={book}>
            <mesh>
              <boxGeometry args={[0.28, 0.022, 0.24]} />
              <meshStandardMaterial color="#874c2e" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.009, 0]}>
              <boxGeometry args={[0.268, 0.014, 0.228]} />
              <meshStandardMaterial color="#ffeed3" roughness={0.85} />
            </mesh>
            {slug === "home" && (
              <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
                <planeGeometry args={[0.222, 0.26]} />
                <meshBasicMaterial map={sketchbookTex} map-colorSpace={SRGBColorSpace} />
              </mesh>
            )}
          </group>

          {!["chennai", "reception"].includes(slug) && (
            <group ref={pen}>
              <mesh rotation={[0.52, 0, 0.24]} position={[0, 0.045, 0]}>
                <cylinderGeometry args={[0.005, 0.0035, 0.148, 10]} />
                <meshStandardMaterial color="#162639" roughness={0.45} />
              </mesh>
            </group>
          )}

          {["chennai", "reception"].includes(slug) && (
            <group ref={bag}>
              {/* Saddle-leather shoulder tote matching editorial posters */}
              <mesh position={[-0.175, 0.94, -0.02]} rotation={[0.1, 0, 0.08]} castShadow>
                <boxGeometry args={[0.085, 0.26, 0.22]} />
                <meshStandardMaterial color="#703d29" roughness={0.68} />
              </mesh>
              <mesh position={[-0.155, 1.16, -0.01]} rotation={[0, 0, 0.14]} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
                <meshStandardMaterial color="#582e1e" roughness={0.7} />
              </mesh>
            </group>
          )}
        </>
      ) : (
        <group ref={certificate}>
          {/* Embossed MAP Academy presentation folio (plain border without unapproved seals) */}
          <mesh castShadow>
            <boxGeometry args={[0.41, 0.29, 0.012]} />
            <meshStandardMaterial color="#c5a45e" roughness={0.32} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.008]} castShadow>
            <boxGeometry args={[0.39, 0.27, 0.006]} />
            <meshStandardMaterial color="#0d2f58" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <ringGeometry args={[0.032, 0.036, 40]} />
            <meshStandardMaterial color="#c5a45e" roughness={0.32} metalness={0.5} />
          </mesh>
        </group>
      )}
    </>
  );
}
