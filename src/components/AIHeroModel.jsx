import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const AIHeroModel = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 7.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.scale.setScalar(0.74);
    scene.add(group);

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.82,
      roughness: 0.2,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.22,
    });
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      metalness: 0.35,
      roughness: 0.08,
      transmission: 0.2,
      transparent: true,
      opacity: 0.72,
      emissive: 0x312e81,
      emissiveIntensity: 0.5,
    });
    const lightMaterial = new THREE.MeshStandardMaterial({
      color: 0xa5b4fc,
      emissive: 0x818cf8,
      emissiveIntensity: 1.6,
    });

    const head = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.45, 1.15, 8, 8, 8), coreMaterial);
    head.position.y = 0.7;
    group.add(head);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.42, 0.08), glassMaterial);
    visor.position.set(0, 0.82, 0.61);
    group.add(visor);

    [-0.45, 0.45].forEach((x) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.105, 24, 24), lightMaterial);
      eye.position.set(x, 0.83, 0.68);
      group.add(eye);
    });

    const body = new THREE.Mesh(new THREE.OctahedronGeometry(0.82, 2), coreMaterial);
    body.position.y = -0.9;
    body.rotation.y = Math.PI / 4;
    group.add(body);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.45, 32), glassMaterial);
    neck.position.y = -0.17;
    group.add(neck);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 16, 128), lightMaterial);
    halo.rotation.x = Math.PI / 2.55;
    halo.position.y = 0.15;
    group.add(halo);

    const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 16, 128), glassMaterial);
    outerHalo.rotation.x = Math.PI / 2.2;
    outerHalo.rotation.z = Math.PI / 8;
    outerHalo.position.y = 0.05;
    group.add(outerHalo);

    const nodeGeometry = new THREE.SphereGeometry(0.055, 16, 16);
    const nodes = [];
    for (let i = 0; i < 18; i += 1) {
      const angle = (i / 18) * Math.PI * 2;
      const radius = i % 2 === 0 ? 2.15 : 2.75;
      const node = new THREE.Mesh(nodeGeometry, lightMaterial);
      node.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.4) * 0.55, Math.sin(angle) * radius * 0.45);
      nodes.push(node);
      group.add(node);
    }

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x818cf8,
        size: 0.035,
        transparent: true,
        opacity: 0.55,
      })
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x9ca3af, 0.85));
    const keyLight = new THREE.PointLight(0x818cf8, 38, 8);
    keyLight.position.set(2.8, 2.6, 3.2);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xa78bfa, 22, 7);
    rimLight.position.set(-2.8, -1.2, 2.5);
    scene.add(rimLight);

    const resize = () => {
      const width = mount.clientWidth || 560;
      const height = mount.clientHeight || 420;
      renderer.setSize(width, height, true);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = performance.now() * 0.001;
      group.rotation.y = Math.sin(t * 0.45) * 0.2;
      group.rotation.x = Math.sin(t * 0.35) * 0.05;
      group.position.y = Math.sin(t * 1.2) * 0.08;
      halo.rotation.z += 0.008;
      outerHalo.rotation.z -= 0.005;
      particles.rotation.y += 0.0015;
      nodes.forEach((node, index) => {
        node.scale.setScalar(1 + Math.sin(t * 2.2 + index) * 0.22);
      });
      renderer.render(scene, camera);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.isMesh || object.isPoints) {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material?.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative h-[260px] w-full sm:h-[390px] lg:h-[520px]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.24),transparent_58%)]" />
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
};

export default AIHeroModel;
