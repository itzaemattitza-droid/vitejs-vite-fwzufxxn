<script setup lang="ts">
import { onMounted } from 'vue';
import * as THREE from 'three';

onMounted(() => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 400 / 300, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(400, 300);

  const canvasContainer = document.getElementById('threeCanvas')!;
  canvasContainer.appendChild(renderer.domElement);

  // Caja acústica (cuboid)
  const geometry = new THREE.BoxGeometry(2, 3, 2);
  const material = new THREE.MeshStandardMaterial({ color: 0x0077ff });
  const box = new THREE.Mesh(geometry, material);
  scene.add(box);

  // Luz
  const light = new THREE.PointLight(0xffffff, 1, 100);
  light.position.set(5, 5, 5);
  scene.add(light);

  camera.position.z = 5;

  function animate() {
    requestAnimationFrame(animate);
    box.rotation.y += 0.01;
    renderer.render(scene, camera);
  }
  animate();
});
</script>

<template>
  <div id="threeCanvas"></div>
</template>
