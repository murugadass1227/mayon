"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { AnimationMixer, LoopOnce, MathUtils, Mesh, MeshStandardMaterial, type AnimationAction } from "three";
import { academyManifest } from "../config/asset-manifest";

export function useAcademyActor(mentor: boolean, formal: boolean) {
  const glb = useGLTF(
    mentor ? academyManifest.models.mentor : academyManifest.models.student,
    false,
    true
  );

  const actor = useMemo(() => {
    const root = clone(glb.scene);
    const fabric = formal
      ? new MeshStandardMaterial({ color: "#0d3259", roughness: 0.68, metalness: 0.04 })
      : null;

    root.traverse((node) => {
      if (node instanceof Mesh) {
        node.castShadow = true;
        if (fabric && node.material.name === "Silk") {
          node.material = fabric;
        }
      }
    });

    const mixer = new AnimationMixer(root);
    const clips: Record<string, AnimationAction> = Object.fromEntries(
      glb.animations.map((clip) => {
        const action = mixer.clipAction(clip);
        action.setLoop(LoopOnce, 1);
        action.clampWhenFinished = true;
        action.paused = true;
        return [clip.name, action];
      })
    );

    const bone = (name: string) => root.getObjectByName(name)!;
    const head = bone("Head");
    const spine = bone("Spine");
    const neckPose = head.quaternion.clone();
    const torsoPose = spine.quaternion.clone();

    return {
      root,
      fabric,
      head,
      smile: bone("Smile"),
      spine,
      leftHand: bone("ElbowL"),
      rightHand: bone("ElbowR"),
      update() {
        head.quaternion.copy(neckPose);
        spine.quaternion.copy(torsoPose);
        mixer.update(0);
        neckPose.copy(head.quaternion);
        torsoPose.copy(spine.quaternion);
      },
      dispose() {
        mixer.stopAllAction();
        fabric?.dispose();
      },
      pose(name: string, t: number, weight = 1) {
        const action = clips[name] ?? clips["idle"];
        if (!action) return;
        action.play();
        action.time = MathUtils.clamp(t, 0, 0.99999) * action.getClip().duration;
        action.setEffectiveWeight(weight);
      },
    };
  }, [glb, formal]);

  useEffect(() => () => actor.dispose(), [actor]);
  return actor;
}
